'use client'

import { useState, useEffect } from 'react'
import { Plus, Calendar, Eye, Edit2, Trash2, LogOut } from 'lucide-react'
import DashboardHome from '@/components/DashboardHome'
import EventForm from '@/components/EventForm'
import EventTable from '@/components/EventTable'

export default function DashboardPage() {
  const [user, setUser] = useState(null)
  const [view, setView] = useState('home')
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      window.location.href = '/auth'
      return
    }
    setUser(JSON.parse(userData))
    
     // Load mock events
    const mockEvents = [
      {
        id: 1,
        title: 'Web Development Workshop',
        date: '2025-02-20',
        time: '14:00',
        isPublic: true,
        status: 'upcoming',
        attendees: 145,
        link: '/live/1',
        streamKey: 'event-1-1234567890-abcd12',
        streamingProvider: 'bunny',
      },
      {
        id: 2,
        title: 'React Performance Talk',
        date: '2025-02-15',
        time: '10:00',
        isPublic: false,
        status: 'upcoming',
        attendees: 67,
        link: '/live/2',
        streamKey: 'event-2-0987654321-efgh34',
        streamingProvider: 'cloudflare',
      },
      {
        id: 3,
        title: 'JavaScript Fundamentals',
        date: '2025-01-28',
        time: '15:00',
        isPublic: true,
        status: 'past',
        attendees: 234,
        link: '/live/3',
        streamKey: 'event-3-5678901234-ijkl56',
        streamingProvider: 'demo',
      },
    ]
    setEvents(mockEvents)
    setLoading(false)
  }, [])

  const handleCreateEvent = (eventData) => {
    const newEvent = {
      id: events.length + 1,
      ...eventData,
      status: 'upcoming',
      attendees: 0,
      link: `/live/${events.length + 1}`,
    }
    setEvents([newEvent, ...events])
    setView('home')
  }

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id))
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    window.location.href = '/auth'
  }

  if (!user || loading) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">EventFlow</h1>
            <p className="text-xs text-muted-foreground">Creator Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome, <span className="text-accent font-semibold">{user.displayName || user.email}</span></span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline text-sm">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* View Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setView('home')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              view === 'home'
                ? 'bg-accent text-accent-foreground shadow-glow-green'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setView('create')}
            className={`px-6 py-2 rounded-lg font-medium flex items-center gap-2 transition-all ${
              view === 'create'
                ? 'bg-accent text-accent-foreground shadow-glow-green'
                : 'bg-secondary text-foreground hover:bg-secondary/80'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Create Event</span>
          </button>
        </div>

        {/* Content Area */}
        {view === 'home' ? (
          <DashboardHome events={events} onDeleteEvent={handleDeleteEvent} />
        ) : (
          <EventForm onSubmit={handleCreateEvent} />
        )}
      </main>
    </div>
  )
}
