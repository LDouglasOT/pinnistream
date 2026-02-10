'use client'

import { useState } from 'react'
import { X, Users } from 'lucide-react'

export default function GatekeeperModal({ eventTitle, onJoin, onClose }) {
  const [displayName, setDisplayName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleJoin = async (e) => {
    e.preventDefault()
    if (!displayName.trim()) return

    setLoading(true)
    setTimeout(() => {
      const userData = {
        id: Math.random(),
        displayName,
        joinedAt: new Date().toISOString(),
      }
      localStorage.setItem('guestUser', JSON.stringify(userData))
      onJoin(userData)
    }, 300)
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="relative w-full max-w-md mx-auto px-6">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Content */}
          <div className="mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-accent/20 p-3 rounded-full">
                <Users className="w-6 h-6 text-accent" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center text-foreground mb-2">Welcome!</h2>
            <p className="text-center text-muted-foreground">
              Join <span className="text-accent font-semibold">{eventTitle}</span> by entering your name
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleJoin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Enter your name"
                autoFocus
                className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-foreground placeholder-muted-foreground"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || !displayName.trim()}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-glow-green"
            >
              {loading ? 'Joining...' : 'Join Event'}
            </button>
          </form>

          <p className="text-center text-muted-foreground text-xs mt-4">
            You are joining as a guest. Your name will be visible to other attendees.
          </p>
        </div>
      </div>
    </div>
  )
}
