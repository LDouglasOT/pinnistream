'use client'

import { Play, Pause, Volume2, VolumeX, Maximize, Settings } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import ReactPlayer from 'react-player'
import { getStreamingUrl, STREAMING_PROVIDERS } from '@/lib/streaming-config'

export default function VideoPlayer({ event, user, streamingProvider = 'bunny' }) {
  const [isPlaying, setIsPlaying] = useState(false) // Start paused to avoid autoplay errors
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(true) // Start muted to allow autoplay
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [streamingUrl, setStreamingUrl] = useState('')
  const [providerInfo, setProviderInfo] = useState(STREAMING_PROVIDERS.BUNNY_CDN)
  const [isLoading, setIsLoading] = useState(true)
  const videoPlayerRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    // Set provider info
    const provider = Object.values(STREAMING_PROVIDERS).find(
      (p) => p.id === streamingProvider
    ) || STREAMING_PROVIDERS.BUNNY_CDN
    setProviderInfo(provider)

    // Get streaming URL
    const url = getStreamingUrl(event, streamingProvider)
    setStreamingUrl(url)
    setIsLoading(true)
  }, [event, streamingProvider])

  const handleReady = () => {
    setIsLoading(false)
  }

  const handleError = (error) => {
    console.error('Video Player Error:', error)
    setIsLoading(false)
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  return (
    <div className="space-y-4">
      {/* Video Container */}
      <div 
        ref={containerRef}
        className="relative w-full bg-black rounded-xl overflow-hidden shadow-lg border border-border group"
      >
        {/* Aspect ratio container */}
        <div className="w-full aspect-video relative bg-gradient-to-br from-secondary to-background overflow-hidden">
          {/* Green glow effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

          {/* Video Player */}
          {streamingUrl ? (
            <ReactPlayer
              ref={videoPlayerRef}
              url={streamingUrl}
              playing={isPlaying}
              volume={isMuted ? 0 : volume / 100}
              muted={isMuted}
              controls={false}
              width="100%"
              height="100%"
              className="absolute inset-0 z-0"
              onReady={handleReady}
              onError={handleError}
               config={{
                file: {
                  attributes: {
                    crossOrigin: 'anonymous',
                    playsInline: true,
                  },
                  hlsOptions: {
                    enableWorker: true,
                    lowLatencyMode: true,
                    // Optimal settings for live streaming
                    maxBufferLength: 30, // Reduce buffer for lower latency
                    enableSoftwareAES: true, // Improve performance
                  },
                },
                youtube: {
                  playerVars: { showinfo: 1, modestbranding: 1 },
                },
                vimeo: {
                  playerOptions: { byline: false, portrait: false },
                },
              }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-secondary opacity-30 animate-pulse flex items-center justify-center">
              <div className="text-center">
                <Settings className="w-12 h-12 text-accent-foreground mx-auto mb-2" />
                <p className="text-white text-sm">No streaming source configured</p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="absolute inset-0 z-30 bg-black/80 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-white text-sm">Loading stream...</p>
              </div>
            </div>
          )}

          {/* Event info overlay */}
          <div className="absolute top-4 left-4 z-20">
            {event.isLive && (
              <div className="flex items-center gap-2 px-3 py-1 bg-destructive/80 text-white rounded-full backdrop-blur-sm animate-pulse-glow">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-xs font-bold">LIVE</span>
              </div>
            )}
          </div>

          {/* Provider info overlay */}
          <div className="absolute top-4 right-4 z-20">
            <div className="flex items-center gap-2 px-3 py-1 bg-black/60 text-white rounded-full backdrop-blur-sm">
              <Settings className="w-4 h-4" />
              <span className="text-xs font-medium">{providerInfo.name}</span>
            </div>
          </div>

          {/* Viewer count overlay */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 px-3 py-2 bg-black/50 rounded-lg backdrop-blur-sm">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-sm font-medium text-white">{event.viewerCount} watching</span>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
          {/* Progress bar */}
          <div className="w-full h-1 bg-secondary rounded-full mb-3 cursor-pointer hover:h-2 transition-all">
            <div className="h-full bg-accent rounded-full" style={{ width: '35%' }}></div>
          </div>

          {/* Control buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(parseInt(e.target.value))
                    if (parseInt(e.target.value) > 0) setIsMuted(false)
                  }}
                  className="w-20 h-1 bg-white/20 rounded-full cursor-pointer accent-accent"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors">
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Event Description */}
      <div className="bg-card border border-border rounded-xl p-6 backdrop-blur-xl">
        <h2 className="text-xl font-bold text-foreground mb-2">{event.title}</h2>
        <p className="text-muted-foreground mb-4">{event.description}</p>

        <div className="flex flex-wrap gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Duration</p>
            <p className="font-semibold text-foreground">{event.duration} minutes</p>
          </div>
          <div>
            <p className="text-muted-foreground">Status</p>
            <p className="font-semibold text-foreground">{event.isLive ? '🔴 Live' : 'Completed'}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Viewers</p>
            <p className="font-semibold text-foreground">{event.viewerCount}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
