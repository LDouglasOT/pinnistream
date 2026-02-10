# Bunny CDN Live Streaming Guide

## Configuration

### Step 1: Configure Environment Variables
Your `.env.local` file should contain:
```env
BUNNY_CDN_API_KEY=d359620a-2fa0-4a6a-bee7c6754828-9d7d-48df
BUNNY_CDN_VIDEO_LIBRARY_ID=595144
BUNNY_CDN_PULL_ZONE=vz-68c39980-ecb
```

### Step 2: Obtain Your Video Library ID and Pull Zone
1. Log in to your Bunny CDN dashboard: https://dash.bunny.net
2. Navigate to "Video Streaming"
3. Note your **Library ID** (found in the dashboard URL or settings)
4. Navigate to "CDN" > "Pull Zones"
5. Create or select a pull zone for streaming

## Creating an Event

### Step 1: Navigate to Dashboard
1. Go to your app's dashboard: `/dashboard`
2. Click "Create Event"

### Step 2: Fill in Event Details
1. **Event Name**: Enter a descriptive name for your event
2. **Description**: Provide details about what the event will cover
3. **Date & Time**: Select when the event will take place
4. **Visibility**: Choose public or private

### Step 3: Complete Event Creation
1. Click "Create Event"
2. On the success page, you will see:
   - **Share Link**: URL to share with attendees
   - **Stream Key**: Unique stream identifier
   - **RTMP Ingest URL**: For your streaming software (OBS/Streamlabs)
   - **HLS Playback URL**: For attendees to watch

## Streaming Setup (Producer)

### Recommended Software
- **OBS Studio**: Free and open-source
- **Streamlabs OBS**: More user-friendly interface
- **XSplit**: Professional streaming software

### OBS Studio Configuration

#### Step 1: Open OBS Settings
1. Open OBS Studio
2. Go to `Settings` > `Stream`

#### Step 2: Configure Stream Settings
1. **Service**: Select "Custom"
2. **Server**: `rtmp://vz-68c39980-ecb.b-cdn.net/live`
3. **Stream Key**: Use the stream key from your event page
4. Click "OK"

#### Step 3: Configure Video Settings
1. Go to `Settings` > `Video`
2. **Base Resolution**: Match your monitor resolution (e.g., 1920x1080)
3. **Output Resolution**: Same as base resolution or 1280x720
4. **Downscale Filter**: Lanczos (Sharpened scaling, 36 samples)
5. **FPS**: 30 or 60 (30 is recommended for most cases)

#### Step 4: Configure Output Settings
1. Go to `Settings` > `Output`
2. **Output Mode**: Advanced
3. **Encoder**: x264 (or NVIDIA NVENC if you have an NVIDIA GPU)
4. **Rate Control**: CBR
5. **Bitrate**: 6000-8000 kbps (1080p) or 4000-6000 kbps (720p)
6. **Audio Bitrate**: 160-320 kbps

#### Step 5: Start Streaming
1. Set up your scenes and sources
2. Click "Start Streaming"

## Watching the Stream (Consumer)

### Attendee Access
1. Share the **Share Link** with your audience
2. Attendees will be directed to your event page
3. The stream will automatically load and play

### Direct Playback URL
- **HLS URL**: `https://vz-68c39980-ecb.b-cdn.net/{stream-key}/playlist.m3u8`
- **RTMP URL**: `rtmp://vz-68c39980-ecb.b-cdn.net/live/{stream-key}`

### Supported Devices
- **Desktop**: Chrome, Firefox, Safari, Edge
- **Mobile**: iOS Safari, Chrome for Android, Firefox for Android
- **Smart TVs**: Apple TV, Android TV, Chromecast

## Troubleshooting

### Common Issues

#### Stream Not Connecting
1. Verify your internet connection
2. Check your firewall settings
3. Confirm stream key and server URL are correct
4. Test with a different internet connection

#### Poor Video Quality
1. Reduce bitrate if you have poor upload speed
2. Check for network congestion
3. Lower resolution or FPS

#### High Latency
1. Use a wired internet connection
2. Reduce buffer settings in streaming software
3. Close unnecessary applications using bandwidth

#### No Sound
1. Check audio source in OBS
2. Verify audio settings in streaming software
3. Check speaker volume on viewer's device

### Testing the Stream
- Use the test page: `/live/test/live`
- Check Bunny CDN dashboard for real-time analytics
- Use OBS Studio's built-in stream test

## Performance Optimization

### For Producers
1. Use a wired internet connection (minimum 10 Mbps upload)
2. Close unnecessary applications
3. Use hardware encoding if available
4. Test your stream before going live

### For Viewers
1. Use a modern web browser
2. Ensure stable internet connection
3. Use wired connection for better performance

## Analytics

### Bunny CDN Dashboard
1. Log in to Bunny CDN dashboard
2. Navigate to "Video Streaming"
3. Select your library
4. View real-time analytics including:
   - Viewer count
   - Bandwidth usage
   - Stream health
   - Geographic distribution

## Support

### Bunny CDN Documentation
- Official Documentation: https://docs.bunny.net/reference/video
- API Reference: https://docs.bunny.net/reference/video-api

### Community Resources
- OBS Studio Forums: https://obsproject.com/forum
- Streamlabs Support: https://streamlabs.com/support
- Bunny CDN Support: https://bunny.net/support
