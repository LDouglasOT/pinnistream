'use client'

import { useState, useEffect } from 'react'
import VideoPlayer from '@/components/VideoPlayer'

const LIVE_EVENT = {
  id: 'live-test',
  title: 'Live Stream Test',
  isLive: true,
  startTime: new Date(),
  duration: 0, // Indicate it's a live stream (no fixed duration)
  description: 'Testing live streaming functionality with Bunny CDN',
  viewerCount: 0,
  streamKey: 'event-live-test-1234567890-live123',
  streamingProvider: 'bunny',
}

export default function LiveStreamTest() {
  const [viewerCount, setViewerCount] = useState(0)

  useEffect(() => {
    // Simulate viewer count increasing
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 3))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-card border border-border rounded-xl p-8 backdrop-blur-xl">
          <h1 className="text-2xl font-bold text-foreground mb-6">Live Stream Test</h1>
          
          <div className="mb-6 p-4 bg-secondary/50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">
              This page tests the live streaming functionality with Bunny CDN.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div>Provider: <span className="font-semibold">Bunny CDN</span></div>
              <div>Stream Key: <span className="font-mono">{LIVE_EVENT.streamKey}</span></div>
              <div>Status: <span className="font-semibold text-destructive animate-pulse">LIVE</span></div>
            </div>
          </div>

          <VideoPlayer 
            event={{ ...LIVE_EVENT, viewerCount }} 
            user={{ name: 'Test Viewer', email: 'viewer@example.com' }}
            streamingProvider={LIVE_EVENT.streamingProvider}
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Live Stream Features:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Real-time video streaming</li>
                <li>• Dynamic viewer count updates</li>
                <li>• Auto-reconnect on stream interruption</li>
                <li>• Low-latency HLS streaming</li>
                <li>• Responsive design for all devices</li>
              </ul>
            </div>
            
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Technical Details:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Protocol: HLS (HTTP Live Streaming)</li>
                <li>• CDN: Bunny CDN with global PoPs</li>
                <li>• Latency: &lt; 1 second</li>
                <li>• Codec: H.264 + AAC</li>
                <li>• Resolution: Adaptive bitrate</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
