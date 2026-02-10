'use client'

import { useSearchParams } from 'next/navigation'
import VideoPlayer from '@/components/VideoPlayer'

const MOCK_EVENT = {
  id: 'test',
  title: 'Test Live Stream',
  isLive: true,
  startTime: new Date(),
  duration: 120,
  description: 'Test stream for verifying video player functionality',
  viewerCount: 42,
  streamKey: 'event-test-1234567890-test123',
  streamingProvider: 'bunny',
}

export default function TestStreamPage() {
  const searchParams = useSearchParams()
  const provider = searchParams.get('provider') || 'bunny'
  const url = searchParams.get('url')

  // Create a test event with optional custom streaming URL
  const testEvent = url ? { ...MOCK_EVENT, streamingUrl: url } : MOCK_EVENT

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-card border border-border rounded-xl p-8 backdrop-blur-xl">
          <h1 className="text-2xl font-bold text-foreground mb-6">Test Live Stream</h1>
          
          <div className="mb-6 p-4 bg-secondary/50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">
              This is a test page to verify the live streaming functionality.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div>Provider: <span className="font-semibold">{provider}</span></div>
              {url && <div>URL: <span className="font-mono">{url}</span></div>}
            </div>
          </div>

          <VideoPlayer 
            event={testEvent} 
            user={{ name: 'Test User', email: 'test@example.com' }}
            streamingProvider={provider}
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Features Tested:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Video player integration</li>
                <li>• Streaming provider selection</li>
                <li>• HLS/DASH stream playback</li>
                <li>• Responsive design</li>
                <li>• Loading and error states</li>
              </ul>
            </div>
            
            <div className="p-4 bg-secondary/30 rounded-lg">
              <h3 className="font-medium text-foreground mb-2">Test Instructions:</h3>
              <ol className="text-sm text-muted-foreground space-y-1">
                <li>Verify that the video player loads correctly</li>
                <li>Check if the stream plays properly</li>
                <li>Test different streaming providers</li>
                <li>Test with custom streaming URLs</li>
                <li>Verify all controls function correctly</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
