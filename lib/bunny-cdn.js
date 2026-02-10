/**
 * Bunny CDN Video Stream Service (JavaScript)
 * Handles real API interaction for live streaming
 */

const API_KEY = "d359620a-2fa0-4a6a-bee7c6754828-9d7d-48df"
const LIBRARY_ID = "595144"

// Your specific host for playback
const STREAM_HOST = 'vz-68c39980-ecb.b-cdn.net'; 
const BASE_URL = `https://video.bunnycdn.com/library/${LIBRARY_ID}/videos`;

const headers = {
  'AccessKey': API_KEY || '',
  'Content-Type': 'application/json',
  'accept': 'application/json',
};

/**
 * Creates a real Video entry in Bunny and returns the streaming credentials.
 * This MUST be called to avoid 404 errors.
 */
export async function generateBunnyStreamKey(eventId, eventTitle) {
  // Debug check: ensure variables are loaded
  if (!API_KEY || !LIBRARY_ID) {
    console.error("MISSING CONFIG: Check your .env.local for API_KEY and LIBRARY_ID");
  }

  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'AccessKey': API_KEY, // Ensure this is the Library API Key
        'Content-Type': 'application/json',
        'accept': 'application/json',
      },
      body: JSON.stringify({ title: eventTitle || `Stream-${eventId}` }),
    });

    if (!response.ok) {
      // This part is crucial: it captures the EXACT error from Bunny
      const errorText = await response.text(); 
      console.error(`Bunny API Rejected Request: Status ${response.status}`, errorText);
      throw new Error(`Bunny API Error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const videoId = data.guid; 

    return {
      videoId,
      streamUrl: `rtmp://publish.bunnycdn.com/live`,
      streamKey: `${API_KEY}_${videoId}`, 
      playbackUrl: `https://${STREAM_HOST}/${videoId}/playlist.m3u8`,
    };
  } catch (error) {
    console.error('Failed to generate Bunny stream:', error.message);
    throw error;
  }
}

/**
 * Gets the current details and status of a stream
 */
export async function getBunnyStreamDetails(videoId) {
  try {
    const response = await fetch(`${BASE_URL}/${videoId}`, {
      method: 'GET',
      headers,
    });
    
    if (!response.ok) return null;
    
    const data = await response.json();
    
    return {
      id: data.guid,
      title: data.title,
      status: data.status, // Status 4 usually means encoding or live
      isLive: data.status === 4,
      views: data.views
    };
  } catch (error) {
    console.error('Error in getBunnyStreamDetails:', error);
    return null;
  }
}

/**
 * Deletes a stream/video from Bunny CDN
 */
export async function deleteBunnyStream(videoId) {
  try {
    const response = await fetch(`${BASE_URL}/${videoId}`, {
      method: 'DELETE',
      headers,
    });
    return response.ok;
  } catch (error) {
    console.error('Error in deleteBunnyStream:', error);
    return false;
  }
}

/**
 * Updates the title of an existing stream
 */
export async function updateBunnyStreamTitle(videoId, newTitle) {
  try {
    const response = await fetch(`${BASE_URL}/${videoId}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ title: newTitle }),
    });
    return response.ok;
  } catch (error) {
    console.error('Error in updateBunnyStreamTitle:', error);
    return false;
  }
}

/**
 * Validates a stream key locally
 */
export function validateBunnyStreamKey(streamKey) {
  // Checks if key exists and follows the basic combined format
  return !!streamKey && streamKey.includes('_');
}