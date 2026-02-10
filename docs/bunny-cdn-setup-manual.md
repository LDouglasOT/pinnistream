# Bunny CDN Manual Setup Guide

Since the Bunny CDN API endpoints are returning 404 errors, here's how to manually create streams and configure your events:

## Step 1: Create a Stream in Bunny CDN Dashboard

1. **Log in to Bunny CDN Dashboard**
   - Go to: https://dash.bunny.net
   - Login with your account

2. **Navigate to Video Streaming**
   - Click on "Video Streaming" in the left sidebar
   - Or go directly to: https://dash.bunny.net/video

3. **Create a New Stream**
   - Click "Add Stream" or "Create Stream"
   - Fill in the stream details:
     - **Name**: Give your stream a descriptive name (e.g., "Webinar 2025-02-08")
     - **Title**: The title that will be displayed to viewers
     - **Description**: Optional description of the stream

4. **Get Your Stream Key**
   - After creating the stream, you'll see:
     - **Stream Name**: The unique identifier
     - **Stream Key**: The secret key for streaming (copy this!)
     - **RTMP URL**: `rtmp://vz-68c39980-ecb.b-cdn.net/live`
     - **Playback URL**: `https://vz-68c39980-ecb.b-cdn.net/<stream-name>/playlist.m3u8`

5. **Save Your Stream Credentials**
   - Copy the following information:
     - **Stream Key**: (e.g., `abc123def456`)
     - **Playback URL**: (e.g., `https://vz-68c39980-ecb.b-cdn.net/abc123def456/playlist.m3u8`)

## Step 2: Configure OBS Studio for Streaming

1. **Open OBS Studio**
   - Download from: https://obsproject.com/
   - Install and launch OBS Studio

2. **Configure Stream Settings**
   - Go to `Settings` > `Stream`
   - **Service**: Select "Custom..."
   - **Server**: `rtmp://vz-68c39980-ecb.b-cdn.net/live`
   - **Stream Key**: Paste your stream key from Bunny CDN dashboard
   - Click `OK`

3. **Configure Video Settings**
   - Go to `Settings` > `Video`
   - **Base Resolution**: 1920x1080 (or your preference)
   - **Output Resolution**: 1920x1080 (or 1280x720)
   - **FPS**: 30 or 60

4. **Configure Output Settings**
   - Go to `Settings` > `Output`
   - **Output Mode**: Simple or Advanced
   - **Video Bitrate**: 6000-8000 kbps (adjust based on your upload speed)
   - **Audio Bitrate**: 160-320 kbps

5. **Start Streaming**
   - Add your video and audio sources
   - Click "Start Streaming"

## Step 3: Add Stream to Your Event

When creating an event in the dashboard, you'll need to manually add your stream key. Since the API is not available, you can:

### Option A: Use Mock Events (Currently Working)
The current system uses mock events with pre-configured stream keys. You can modify these in:

**File**: `app/live/[id]/page.jsx`
```javascript
const MOCK_EVENTS = {
  1: {
    id: 1,
    title: 'Your Event Title',
    isLive: true,
    startTime: new Date(),
    duration: 90,
    description: 'Your event description',
    viewerCount: 145,
    streamingUrl: 'https://vz-68c39980-ecb.b-cdn.net/your-stream-key/playlist.m3u8',
    streamingProvider: 'bunny',
    streamKey: 'your-stream-key',  // Add this line
  },
}
```

### Option B: Future API Integration
Once the Bunny CDN API is available, the system will automatically:
1. Generate unique stream keys for each event
2. Create streams via the Bunny CDN API
3. Display streaming URLs on the event success page

## Step 4: Test Your Stream

1. **Check Bunny CDN Dashboard**
   - Go to https://dash.bunny.net/video
   - Click on your stream
   - You should see:
     - **Status**: Active/Live
     - **Viewer Count**: Number of current viewers
     - **Incoming Bitrate**: Your upload speed

2. **Test Playback**
   - Copy the playback URL: `https://vz-68c39980-ecb.b-cdn.net/<stream-key>/playlist.m3u8`
   - Open it in a web browser
   - You should see your live stream

3. **Check Event Page**
   - Go to your event page in the app
   - The stream should automatically load and play

## Troubleshooting

### Stream Not Starting in OBS
- [ ] Verify stream key is correct (no extra spaces)
- [ ] Check internet connection (minimum 10 Mbps upload)
- [ ] Disable firewall temporarily to test
- [ ] Try a different streaming software

### Viewers Can't See the Stream
- [ ] Check if stream is actually live in Bunny CDN dashboard
- [ ] Verify playback URL is correct
- [ ] Test playback URL in incognito browser
- [ ] Check CDN status page for outages

### Poor Video Quality
- [ ] Increase bitrate if you have good upload speed
- [ ] Reduce resolution if upload speed is limited
- [ ] Check for network congestion
- [ ] Close bandwidth-heavy applications

### Audio Issues
- [ ] Check audio sources in OBS
- [ ] Verify audio device is not muted
- [ ] Check system audio settings
- [ ] Test with different audio source

## Supported Streaming Software

### OBS Studio (Recommended)
- Free and open source
- Cross-platform (Windows, Mac, Linux)
- Extensive customization options
- Download: https://obsproject.com/

### Streamlabs OBS
- Based on OBS Studio
- More user-friendly interface
- Built-in overlays and themes
- Download: https://streamlabs.com/

### XSplit
- Professional streaming software
- Advanced features
- Paid license required
- Download: https://www.xsplit.com/

### vMix
- Professional video mixing software
- Advanced production features
- Paid license required
- Download: https://www.vmix.com/

## Stream Quality Recommendations

### For 1080p Streaming
- **Resolution**: 1920x1080
- **FPS**: 30 or 60
- **Video Bitrate**: 6000-8000 kbps
- **Audio Bitrate**: 256-320 kbps
- **Upload Speed**: Minimum 15-20 Mbps

### For 720p Streaming
- **Resolution**: 1280x720
- **FPS**: 30 or 60
- **Video Bitrate**: 4000-6000 kbps
- **Audio Bitrate**: 160-256 kbps
- **Upload Speed**: Minimum 10-15 Mbps

### For 480p Streaming
- **Resolution**: 854x480
- **FPS**: 30
- **Video Bitrate**: 2000-4000 kbps
- **Audio Bitrate**: 128-192 kbps
- **Upload Speed**: Minimum 5-10 Mbps

## Contact Support

If you continue to have issues:

1. **Bunny CDN Support**
   - Email: support@bunny.net
   - Documentation: https://docs.bunny.net/

2. **OBS Studio Support**
   - Forums: https://obsproject.com/forum
   - Discord: https://obsproject.com/discord

3. **App Developer Support**
   - Check the app documentation
   - Report bugs via GitHub issues

## Next Steps for API Integration

To enable automatic stream creation in the future:

1. **Verify API Access**
   - Check if your API key has video streaming permissions
   - Contact Bunny CDN support to enable API access
   - Verify your subscription includes API access

2. **Monitor API Status**
   - Check Bunny CDN status page
   - Subscribe to API update notifications
   - Test API endpoints periodically

3. **Plan Integration**
   - Once API is available, update `lib/bunny-cdn.js`
   - Enable automatic stream creation
   - Add stream management features

## Quick Reference

### Your Bunny CDN Credentials
- **Pull Zone**: `vz-68c39980-ecb`
- **CDN Hostname**: `vz-68c39980-ecb.b-cdn.net`
- **RTMP URL**: `rtmp://vz-68c39980-ecb.b-cdn.net/live`
- **HLS Base URL**: `https://vz-68c39980-ecb.b-cdn.net/`

### Stream Format
- **Stream Key**: Unique identifier (e.g., `abc123`)
- **Playback URL**: `https://vz-68c39980-ecb.b-cdn.net/{stream-key}/playlist.m3u8`

### Minimum Requirements
- **Upload Speed**: 10 Mbps minimum
- **Recommended**: 25+ Mbps for 1080p
- **Browser**: Modern browser with HLS support
- **Player**: Video.js, hls.js, or native HLS
