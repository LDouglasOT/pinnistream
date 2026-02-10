'use client'

import React, { useState, useEffect } from 'react'
import { LogOut, Zap, MessageSquare, HelpCircle, BarChart3 } from 'lucide-react'
import GatekeeperModal from '@/components/GatekeeperModal'
import VideoPlayer from '@/components/VideoPlayer'
import InteractionSidebar from '@/components/InteractionSidebar'

const MOCK_EVENTS = {
  1: {
    id: 1,
    title: 'Web Development Workshop',
    isLive: true,
    startTime: new Date(),
    duration: 90,
    description: 'Learn modern web development techniques',
    viewerCount: 145,
    streamingUrl: 'https://vz-68c39980-ecb.b-cdn.net/event-1/playlist.m3u8',
    streamingProvider: 'bunny',
    streamKey: 'event-1-1234567890-abcd12',
    playbackUrl: 'https://vz-68c39980-ecb.b-cdn.net/event-1/playlist.m3u8',
    streamUrl: 'rtmp://publish.bunnycdn.com/live',
  },
  2: {
    id: 2,
    title: 'React Performance Talk',
    isLive: true,
    startTime: new Date(),
    duration: 60,
    description: 'Optimizing React applications for performance',
    viewerCount: 67,
    streamingUrl: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
    streamingProvider: 'cloudflare',
    streamKey: 'event-2-0987654321-efgh34',
    playbackUrl: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
    streamUrl: 'rtmp://live.cloudflare.com/live',
  },
  3: {
    id: 3,
    title: 'JavaScript Fundamentals',
    isLive: false,
    startTime: new Date(Date.now() - 3600000),
    duration: 120,
    description: 'Complete JavaScript basics course',
    viewerCount: 234,
    streamingUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    streamingProvider: 'demo',
    streamKey: 'event-3-5678901234-ijkl56',
    playbackUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    streamUrl: 'rtmp://demo-stream.com/live',
  },
}

import { STREAMING_PROVIDERS } from '@/lib/streaming-config'

export default function LiveEventPage({ params }) {
  const [event, setEvent] = useState(null)
  const [user, setUser] = useState(null)
  const [showGatekeeper, setShowGatekeeper] = useState(true)
  const [activeTab, setActiveTab] = useState('chat')
  const [isMobile, setIsMobile] = useState(false)
  const [showSidebar, setShowSidebar] = useState(true)
  const [streamingProvider, setStreamingProvider] = useState('bunny')

  const eventId = React.use(params).id

  useEffect(() => {
    const event = MOCK_EVENTS[eventId] || MOCK_EVENTS[1]
    setEvent(event)
    if (event.streamingProvider) {
      setStreamingProvider(event.streamingProvider)
    }
    setEvent(event)

    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
      setShowGatekeeper(false)
    } else {
      const guestUser = localStorage.getItem('guestUser')
      if (guestUser) {
        setUser(JSON.parse(guestUser))
        setShowGatekeeper(false)
      }
    }

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [eventId])

  const handleJoinEvent = (userData) => {
    setUser(userData)
    setShowGatekeeper(false)
  }

  const handleLeaveEvent = () => {
    localStorage.removeItem('guestUser')
    window.location.href = '/auth'
  }

  if (!event) return null

  return (
    <>
      {showGatekeeper && <GatekeeperModal eventTitle={event.title} onJoin={handleJoinEvent} onClose={() => {}} />}

      <div className="min-h-screen bg-background">
        {/* Top Bar */}
        <div className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <h1 className="text-lg font-bold text-foreground truncate">{event.title}</h1>
              {event.isLive && (
                <div className="flex items-center gap-2 px-3 py-1 bg-destructive/20 text-destructive rounded-full animate-pulse-glow">
                  <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
                  <span className="text-xs font-semibold">LIVE</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground hidden sm:block">
                {event.viewerCount} watching
              </div>
              <button
                onClick={handleLeaveEvent}
                className="flex items-center gap-2 px-4 py-2 bg-destructive/20 hover:bg-destructive/30 text-destructive rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Leave</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Video Area */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">Live Stream</h2>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-muted-foreground">Provider:</label>
                  <select
                    value={streamingProvider}
                    onChange={(e) => setStreamingProvider(e.target.value)}
                    className="px-3 py-1 text-sm bg-background border border-border rounded-md hover:bg-accent/5 transition-colors"
                  >
                    {Object.values(STREAMING_PROVIDERS).map((provider) => (
                      <option key={provider.id} value={provider.id}>
                        {provider.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <VideoPlayer 
                event={event} 
                user={user} 
                streamingProvider={streamingProvider} 
              />
            </div>

            {/* Sidebar - Desktop */}
            {!isMobile && (
              <aside className="w-full lg:w-96 flex flex-col">
                <InteractionSidebar
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  user={user}
                  eventId={event.id}
                />
              </aside>
            )}
          </div>

          {/* Bottom Sheet - Mobile */}
          {isMobile && showSidebar && (
            <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border rounded-t-2xl p-4 max-h-96 overflow-y-auto z-30">
              <InteractionSidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                user={user}
                eventId={event.id}
                isMobile
              />
            </div>
          )}
        </main>
      </div>
    </>
  )
}
