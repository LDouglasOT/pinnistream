'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Play, Users, Zap, Globe, Lock, ArrowRight } from 'lucide-react'

export default function Page() {
  const [user, setUser] = useState(null)
  const [eventCode, setEventCode] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleJoinEvent = () => {
    if (!eventCode.trim()) {
      setError('Please enter an event code')
      return
    }
    setError('')
    router.push(`/live/${eventCode}`)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleJoinEvent()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background overflow-hidden">
      {/* Decorative glow elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-border bg-background/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">EventFlow</h1>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm text-muted-foreground hidden sm:inline">Welcome back, {user.displayName || user.email}</span>
                <Link
                  href="/dashboard"
                  className="px-6 py-2 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all shadow-lg hover:shadow-glow-green"
                >
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/auth"
                  className="px-6 py-2 text-accent hover:text-accent/80 font-semibold transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth"
                  className="px-6 py-2 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all shadow-lg hover:shadow-glow-green"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Host stunning live events
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-lg">
              EventFlow is a sophisticated platform for creators to broadcast live events with real-time interaction, chat, Q&A, and polls.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/auth"
                className="px-8 py-3 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all shadow-lg hover:shadow-glow-green flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                Start Hosting
              </Link>
              <Link
                href="/live/1"
                className="px-8 py-3 border border-border text-foreground hover:bg-secondary/30 font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
              >
                Watch Demo
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative h-96 rounded-2xl bg-gradient-to-br from-secondary via-primary to-secondary border border-border overflow-hidden shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Zap className="w-20 h-20 text-accent mx-auto mb-4 animate-float" />
                <p className="text-foreground font-semibold">Live Event Platform</p>
              </div>
            </div>
            <div className="absolute top-4 right-4 px-3 py-1 bg-accent/80 text-accent-foreground text-xs font-bold rounded-full flex items-center gap-2 animate-pulse-glow">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              LIVE
            </div>
          </div>
        </div>

        {/* Join with Event Code */}
        <div className="bg-card border border-border rounded-2xl p-8 backdrop-blur-xl shadow-lg mb-20">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-5 h-5 text-accent" />
            <h3 className="text-2xl font-bold text-foreground">Join a Private Event</h3>
          </div>
          <p className="text-muted-foreground mb-6">
            Have an event code? Enter it below to join a private event.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Enter event code"
                value={eventCode}
                onChange={(e) => {
                  setEventCode(e.target.value.toUpperCase())
                  setError('')
                }}
                onKeyDown={handleKeyDown}
                className="w-full px-4 py-3 bg-secondary/50 border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
              />
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </div>
            <button
              onClick={handleJoinEvent}
              className="px-6 py-3 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all shadow-lg hover:shadow-glow-green whitespace-nowrap"
            >
              Join Event
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          <FeatureCard
            icon={<Users className="w-8 h-8 text-accent" />}
            title="Real-time Interaction"
            description="Engage your audience with live chat, questions, and polls during your event."
          />
          <FeatureCard
            icon={<Globe className="w-8 h-8 text-accent" />}
            title="Public & Private Events"
            description="Host open events with shareable links or private events with access codes."
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8 text-accent" />}
            title="Instant Analytics"
            description="Track viewer count, engagement metrics, and attendee interactions in real-time."
          />
        </div>

        {/* How it works */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-foreground mb-12 text-center">How it works</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: '1', title: 'Create', desc: 'Set up your event with a title, date, and visibility settings' },
              { num: '2', title: 'Share', desc: 'Get a shareable link and send it to your audience' },
              { num: '3', title: 'Go Live', desc: 'Start streaming and engage with real-time interactions' },
              { num: '4', title: 'Analyze', desc: 'View detailed analytics about your audience and engagement' },
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-card border border-border rounded-lg p-6 text-center h-full backdrop-blur-xl hover:border-accent/50 transition-colors">
                  <div className="w-12 h-12 bg-accent/20 text-accent rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {step.num}
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-accent/30 to-accent/10"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-card border border-border rounded-2xl p-12 text-center backdrop-blur-xl shadow-lg">
          <h3 className="text-3xl font-bold text-foreground mb-4">Ready to host your first event?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of creators hosting amazing live events. Start for free today.
          </p>
          <Link
            href="/auth"
            className="inline-block px-8 py-3 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all shadow-lg hover:shadow-glow-green"
          >
            Create Your First Event
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border bg-background/50 backdrop-blur-xl mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-muted-foreground text-sm">
          <p>© 2025 EventFlow. Built with ❤️ for creators everywhere.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 backdrop-blur-xl hover:border-accent/50 transition-all hover:shadow-glow-green group">
      <div className="mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h4 className="font-semibold text-foreground mb-2">{title}</h4>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  )
}
