'use client'

import { useState } from 'react'
import { Calendar, Clock, Lock, Globe, Copy, Check, Plus, Trash2 } from 'lucide-react'
import Confetti from './Confetti'
import { generateBunnyStreamKey } from '@/lib/bunny-cdn'

export default function EventForm({ onSubmit }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    isPublic: true,
    accessCode: '',
  })
  const [successData, setSuccessData] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleNext = () => {
    if (step === 1 && (!formData.title || !formData.date || !formData.time)) {
      alert('Please fill in all required fields')
      return
    }
    setStep(step + 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const eventId = Math.random().toString(36).substr(2, 9)
    const shareLink = `${window.location.origin}/live/${eventId}`
    
    // Generate Bunny CDN stream key
    let streamData = null
    try {
      streamData = await generateBunnyStreamKey(eventId, formData.title)
    } catch (error) {
      console.error('Error generating stream key:', error)
      // Fallback to locally generated data if API fails
      streamData = {
        streamKey: `event-${eventId}-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
        streamUrl: 'rtmp://publish.bunnycdn.com/live',
        playbackUrl: `https://vz-68c39980-ecb.b-cdn.net/event-${eventId}/playlist.m3u8`,
      }
    }
    
    const eventData = {
      ...formData,
      shareLink,
      streamKey: streamData.streamKey,
      streamUrl: streamData.streamUrl,
      playbackUrl: streamData.playbackUrl,
      videoId: streamData.videoId,
      streamingProvider: 'bunny', // Default to Bunny CDN
      created: new Date().toISOString(),
    }
    
    setSuccessData(eventData)
    
    onSubmit({
      ...formData,
      link: shareLink,
      streamKey: streamData.streamKey,
      streamUrl: streamData.streamUrl,
      playbackUrl: streamData.playbackUrl,
      streamingProvider: 'bunny',
    })
    
    setStep(3)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(successData.shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (step === 3 && successData) {
    return <SuccessPage data={successData} onCopyLink={copyToClipboard} copied={copied} />
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card border border-border rounded-2xl p-8 backdrop-blur-xl">
        {/* Progress indicator */}
        <div className="flex items-center gap-4 mb-8">
          {[1, 2].map(s => (
            <div key={s} className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= s ? 'bg-accent text-accent-foreground' : 'bg-secondary text-muted-foreground'
                }`}
              >
                {s}
              </div>
              {s < 2 && <div className="w-8 h-0.5 bg-border"></div>}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 ? (
            <>
              <h2 className="text-2xl font-bold text-foreground mb-6">Basic Information</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Event Name *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., JavaScript Workshop 2025"
                    className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-foreground placeholder-muted-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="What is your event about?"
                    rows={4}
                    className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-foreground placeholder-muted-foreground resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Date *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Time *</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-foreground"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 rounded-lg transition-all shadow-lg hover:shadow-glow-green"
                >
                  Next Step
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-foreground mb-6">Visibility & Access</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-4">Event Type</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors" onClick={() => setFormData(prev => ({ ...prev, isPublic: true }))}>
                      <input
                        type="radio"
                        name="isPublic"
                        checked={formData.isPublic}
                        onChange={() => setFormData(prev => ({ ...prev, isPublic: true }))}
                        className="w-4 h-4 accent-accent"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-medium text-foreground mb-1">
                          <Globe className="w-4 h-4 text-accent" />
                          Public Event
                        </div>
                        <p className="text-sm text-muted-foreground">Anyone with the link can join</p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors" onClick={() => setFormData(prev => ({ ...prev, isPublic: false }))}>
                      <input
                        type="radio"
                        name="isPublic"
                        checked={!formData.isPublic}
                        onChange={() => setFormData(prev => ({ ...prev, isPublic: false }))}
                        className="w-4 h-4 accent-accent"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 font-medium text-foreground mb-1">
                          <Lock className="w-4 h-4 text-accent" />
                          Private Event
                        </div>
                        <p className="text-sm text-muted-foreground">Requires access code to join</p>
                      </div>
                    </label>
                  </div>
                </div>

                {!formData.isPublic && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Access Code</label>
                    <input
                      type="text"
                      name="accessCode"
                      value={formData.accessCode}
                      onChange={handleChange}
                      placeholder="e.g., SECRET123"
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-foreground placeholder-muted-foreground"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-4 mt-8">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 bg-secondary hover:bg-secondary/80 text-foreground font-semibold py-3 rounded-lg transition-all"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 rounded-lg transition-all shadow-lg hover:shadow-glow-green"
                >
                  Create Event
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  )
}

function SuccessPage({ data, onCopyLink, copied }) {
  const calendarEvents = [
    { name: 'Google Calendar', url: '#' },
    { name: 'Outlook Calendar', url: '#' },
    { name: 'Download ICS', url: '#' },
  ]

  return (
    <>
      <Confetti />
      <div className="max-w-2xl mx-auto">
      <div className="bg-card border border-border rounded-2xl p-8 backdrop-blur-xl text-center">
        {/* Success icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center animate-float">
            <Check className="w-8 h-8 text-accent" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-foreground mb-2">Event Created!</h2>
        <p className="text-muted-foreground mb-8">Your event is ready to go. Share the link below to invite attendees.</p>

        {/* Event summary */}
        <div className="bg-secondary rounded-lg p-6 mb-8 text-left">
          <div className="space-y-3">
            <div>
              <p className="text-muted-foreground text-sm">Event Name</p>
              <p className="font-bold text-foreground">{data.title}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-muted-foreground text-sm">Date</p>
                <p className="font-semibold text-foreground">{new Date(data.date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Time</p>
                <p className="font-semibold text-foreground">{data.time}</p>
              </div>
            </div>
            {data.streamKey && (
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Stream Key</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={data.streamKey}
                      readOnly
                      className="flex-1 px-3 py-2 bg-secondary border border-border rounded-lg text-foreground font-mono text-sm"
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(data.streamKey)}
                      className="px-3 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition-colors"
                      title="Copy stream key"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">RTMP Ingest URL (Producer - for OBS)</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={data.streamUrl}
                      readOnly
                      className="flex-1 px-3 py-2 bg-secondary border border-border rounded-lg text-foreground font-mono text-sm"
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(data.streamUrl)}
                      className="px-3 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition-colors"
                      title="Copy RTMP URL"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">HLS Playback URL (Consumer - for viewers)</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={data.playbackUrl}
                      readOnly
                      className="flex-1 px-3 py-2 bg-secondary border border-border rounded-lg text-foreground font-mono text-sm"
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(data.playbackUrl)}
                      className="px-3 py-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition-colors"
                      title="Copy playback URL"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Share link */}
        <div className="mb-8">
          <p className="text-sm font-medium text-foreground mb-3">Shareable Link</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={data.shareLink}
              readOnly
              className="flex-1 px-4 py-3 bg-secondary border border-border rounded-lg text-foreground text-sm"
            />
            <button
              onClick={onCopyLink}
              className={`px-4 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                copied
                  ? 'bg-accent/20 text-accent'
                  : 'bg-accent hover:bg-accent/90 text-accent-foreground'
              }`}
            >
              <Copy className="w-4 h-4" />
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Add to calendar */}
        <div className="mb-8">
          <p className="text-sm font-medium text-foreground mb-3">Add to Calendar</p>
          <div className="grid grid-cols-3 gap-2">
            {calendarEvents.map(event => (
              <button
                key={event.name}
                className="px-4 py-2 bg-secondary hover:bg-secondary/80 text-foreground text-sm rounded-lg transition-all"
              >
                {event.name}
              </button>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-4">
          <a
            href="/dashboard"
            className="flex-1 bg-secondary hover:bg-secondary/80 text-foreground font-semibold py-3 rounded-lg transition-all"
          >
            Back to Dashboard
          </a>
          <button
            onClick={() => window.location.reload()}
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 rounded-lg transition-all shadow-lg hover:shadow-glow-green"
          >
            Create Another
          </button>
        </div>
      </div>
    </div>
    </>
  )
}
