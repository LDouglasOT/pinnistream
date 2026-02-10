export const STREAMING_PROVIDERS = {
  BUNNY_CDN: {
    id: 'bunny',
    name: 'Bunny CDN',
    description: 'High-performance CDN with global coverage and low latency',
    documentationUrl: 'https://bunny.net/docs/video-streaming',
    features: [
      'Ultra-low latency streaming',
      'Global CDN distribution',
      'DVR support',
      'HLS and DASH streaming',
      'Custom branding',
    ],
  },
  CLOUDFLARE: {
    id: 'cloudflare',
    name: 'Cloudflare Stream',
    description: 'Simple and scalable video streaming platform',
    documentationUrl: 'https://developers.cloudflare.com/stream/',
    features: [
      'Built-in DRM',
      'Adaptive bitrate streaming',
      'Live and on-demand support',
      'Global distribution',
      'Analytics dashboard',
    ],
  },
  DEMO: {
    id: 'demo',
    name: 'Demo Stream',
    description: 'Test stream for demonstration purposes',
    documentationUrl: '',
    features: ['Sample stream for testing'],
  },
}

export const getStreamingUrl = (event, provider = 'bunny') => {
  // In a real application, this would fetch the streaming URL from your backend
  // based on the event ID and provider configuration
  
  if (provider === 'bunny') {
    // If event has a playbackUrl, use it directly
    if (event.playbackUrl) {
      return event.playbackUrl
    }
    // If event has a stream key, generate the dynamic Bunny CDN URL
    if (event.streamKey) {
      const pullZone = process.env.BUNNY_CDN_PULL_ZONE || 'demo-zone'
      return `https://${pullZone}.b-cdn.net/${event.streamKey}/playlist.m3u8`
    }
    // Fallback to default stream
    return event.streamingUrl || 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8'
  } else if (provider === 'cloudflare') {
    return event.streamingUrl || 'https://videodelivery.net/1234567890/playlist.m3u8'
  } else {
    // Demo stream
    return 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8'
  }
}

/**
 * Gets the ingest URL for a specific streaming provider and event
 * @param {Object} event - The event object
 * @param {string} provider - The streaming provider (default: 'bunny')
 * @returns {string} The ingest URL for the stream
 */
export const getIngestUrl = (event, provider = 'bunny') => {
  if (provider === 'bunny') {
    // If event has a streamUrl, use it directly
    if (event.streamUrl) {
      return event.streamUrl
    }
    const pullZone = process.env.BUNNY_CDN_PULL_ZONE || 'demo-zone'
    return `rtmp://${pullZone}.b-cdn.net/live`
  } else if (provider === 'cloudflare') {
    return 'rtmp://live.cloudflare.com/live'
  } else {
    return 'rtmp://demo-stream.com/live'
  }
}

export const validateStreamingUrl = (url) => {
  return url && (url.includes('.m3u8') || url.includes('.mpd') || url.includes('.mp4'))
}
