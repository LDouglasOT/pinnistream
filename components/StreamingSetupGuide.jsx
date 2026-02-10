'use client'

import { useState, useEffect } from 'react'
import { Play, Settings, ExternalLink, Copy, Check, AlertCircle } from 'lucide-react'
import { STREAMING_PROVIDERS } from '@/lib/streaming-config'

export default function StreamingSetupGuide({ provider, streamingUrl, onUpdateStream }) {
  const [selectedProvider, setSelectedProvider] = useState(provider || 'bunny')
  const [customUrl, setCustomUrl] = useState(streamingUrl || '')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (provider) {
      setSelectedProvider(provider)
    }
    if (streamingUrl) {
      setCustomUrl(streamingUrl)
    }
  }, [provider, streamingUrl])

  const handleProviderChange = (e) => {
    const newProvider = e.target.value
    setSelectedProvider(newProvider)
    onUpdateStream(newProvider, customUrl)
  }

  const handleUrlChange = (e) => {
    const newUrl = e.target.value
    setCustomUrl(newUrl)
    onUpdateStream(selectedProvider, newUrl)
  }

  const copySetupGuide = () => {
    const guide = getSetupGuide(selectedProvider)
    navigator.clipboard.writeText(guide.instructions)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const providerInfo = STREAMING_PROVIDERS[selectedProvider.toUpperCase()] || STREAMING_PROVIDERS.BUNNY_CDN

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-xl p-6 backdrop-blur-xl">
        <h3 className="text-lg font-semibold text-foreground mb-4">Streaming Configuration</h3>
        
        <div className="space-y-4">
          {/* Provider Selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Streaming Provider</label>
            <select
              value={selectedProvider}
              onChange={handleProviderChange}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            >
              {Object.entries(STREAMING_PROVIDERS).map(([key, value]) => (
                <option key={key} value={value.id}>
                  {value.name} - {value.description}
                </option>
              ))}
            </select>
          </div>

          {/* Streaming URL */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Stream URL</label>
            <input
              type="text"
              value={customUrl}
              onChange={handleUrlChange}
              placeholder={getDefaultStreamUrl(selectedProvider)}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Supports HLS (.m3u8), DASH (.mpd), and MP4 formats
            </p>
          </div>
        </div>
      </div>

      {/* Setup Guide */}
      <div className="bg-card border border-border rounded-xl p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">
            {providerInfo.name} Setup Guide
          </h3>
          {providerInfo.documentationUrl && (
            <a
              href={providerInfo.documentationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors"
            >
              Documentation <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="bg-secondary/50 rounded-lg p-4 font-mono text-sm space-y-2">
          {getSetupGuide(selectedProvider).instructions.split('\n').map((line, index) => (
            <div key={index} className="text-muted-foreground">
              {line}
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={copySetupGuide}
            className="flex items-center gap-2 px-3 py-1 text-sm bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition-colors"
          >
            <Copy className="w-4 h-4" />
            {copied ? 'Copied!' : 'Copy Guide'}
          </button>
        </div>
      </div>

      {/* Provider Features */}
      <div className="bg-card border border-border rounded-xl p-6 backdrop-blur-xl">
        <h3 className="text-lg font-semibold text-foreground mb-4">Key Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {providerInfo.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Test Stream */}
      <div className="bg-card border border-border rounded-xl p-6 backdrop-blur-xl">
        <h3 className="text-lg font-semibold text-foreground mb-4">Test Your Stream</h3>
        <div className="flex gap-4">
          <button
            onClick={() => window.open(`/live/test?provider=${selectedProvider}&url=${encodeURIComponent(customUrl)}`, '_blank')}
            className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition-colors"
          >
            <Play className="w-4 h-4" />
            Preview Stream
          </button>
          <button
            onClick={() => handleTestStream(selectedProvider, customUrl)}
            className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-foreground rounded-lg transition-colors"
          >
            <Settings className="w-4 h-4" />
            Test Connection
          </button>
        </div>
      </div>
    </div>
  )
}

function getSetupGuide(provider) {
  const guides = {
    bunny: {
      title: 'Bunny CDN Live Streaming Setup',
      instructions: `1. Sign up for Bunny CDN at https://bunny.net
2. Navigate to "Video Streaming" in your dashboard
3. Create a new stream or use the automatically generated stream key below
4. Configure your streaming software (OBS, Streamlabs, etc.)
5. Set the RTMP Server to: rtmp://<your-zone>.b-cdn.net/live
6. Set the Stream Key to: ${customUrl || '<your-stream-key>'}
7. Start streaming from your software
8. Your live stream will be available globally with ultra-low latency

Example RTMP URL: rtmp://demo-zone.b-cdn.net/live
Example Stream Key: event-12345-67890-abc123

Live Stream URL: https://<your-zone>.b-cdn.net/<stream-key>/playlist.m3u8

Bunny CDN Live Streaming Features:
- Global CDN distribution with 100+ POPs
- Ultra-low latency (sub-second) streaming
- Auto-scaling infrastructure
- DVR support (time-shifted viewing)
- HLS and DASH adaptive bitrate streaming
- Built-in DDoS protection
- Real-time analytics

Recommended OBS Settings:
- Video Bitrate: 6000-8000 kbps
- Audio Bitrate: 160-320 kbps
- Resolution: 1080p (1920x1080) or 720p (1280x720)
- FPS: 30 or 60
- Encoder: x264 or NVIDIA NVENC (if available)

Troubleshooting Tips:
- Ensure your streaming software is properly connected
- Check your internet connection speed
- Verify stream key and server URL
- Monitor Bunny CDN dashboard for errors`
    },
    cloudflare: {
      title: 'Cloudflare Stream Setup',
      instructions: `1. Sign up for Cloudflare at https://cloudflare.com
2. Navigate to Cloudflare Stream in your dashboard
3. Upload a video or start a live stream
4. Copy the streaming URL from the video details
5. Paste the URL in the "Stream URL" field above

Example URL format: https://videodelivery.net/<video-id>/playlist.m3u8`
    },
    demo: {
      title: 'Demo Stream Setup',
      instructions: `This is a demo stream for testing purposes.
No setup required - the demo stream is already configured.

Use this to test your video player functionality before setting up
your own streaming service.`
    }
  }

  return guides[provider] || guides.bunny
}

function getDefaultStreamUrl(provider) {
  const defaultUrls = {
    bunny: 'https://<your-zone>.b-cdn.net/stream.m3u8',
    cloudflare: 'https://videodelivery.net/<video-id>/playlist.m3u8',
    demo: 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8'
  }

  return defaultUrls[provider] || defaultUrls.bunny
}

function handleTestStream(provider, url) {
  // Simple validation check
  if (!url) {
    alert('Please enter a stream URL first')
    return
  }

  if (!url.includes('.m3u8') && !url.includes('.mpd') && !url.includes('.mp4')) {
    alert('Please enter a valid streaming URL (must end with .m3u8, .mpd, or .mp4)')
    return
  }

  // Create a test video element to verify the stream
  const video = document.createElement('video')
  video.src = url
  video.preload = 'metadata'

  video.addEventListener('loadedmetadata', () => {
    alert(`✅ Stream connection successful!
Duration: ${video.duration ? `${video.duration.toFixed(2)} seconds` : 'Live stream'}
Size: ${video.videoWidth}x${video.videoHeight}`)
  })

  video.addEventListener('error', () => {
    alert('❌ Failed to connect to stream. Please check your URL.')
  })

  // Cleanup
  setTimeout(() => {
    if (video) {
      video.remove()
    }
  }, 5000)
}
