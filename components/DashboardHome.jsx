'use client'

import { Calendar, Eye, Trash2, Lock, Globe, Users } from 'lucide-react'
import EventTable from './EventTable' // Declare the EventTable variable here

export default function DashboardHome({ events, onDeleteEvent }) {
  const upcomingEvents = events.filter(e => e.status === 'upcoming')
  const pastEvents = events.filter(e => e.status === 'past')

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          label="Upcoming Events"
          value={upcomingEvents.length}
          icon={<Calendar className="w-6 h-6" />}
        />
        <StatCard
          label="Total Attendees"
          value={events.reduce((sum, e) => sum + e.attendees, 0)}
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          label="Completed Events"
          value={pastEvents.length}
          icon={<Eye className="w-6 h-6" />}
        />
      </div>

      {/* Upcoming Events */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Upcoming Events</h2>
        {upcomingEvents.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-8 text-center">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">No upcoming events. Create one to get started!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map(event => (
              <EventCard key={event.id} event={event} onDelete={onDeleteEvent} />
            ))}
          </div>
        )}
      </div>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Past Events</h2>
          <EventTable events={pastEvents} onDelete={onDeleteEvent} />
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 backdrop-blur-xl hover:border-accent/50 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-muted-foreground text-sm mb-1">{label}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div className="text-accent opacity-20">{icon}</div>
      </div>
    </div>
  )
}

function EventCard({ event, onDelete }) {
  return (
    <div className="group bg-card border border-border rounded-xl p-6 backdrop-blur-xl hover:border-accent/50 hover:shadow-glow-green transition-all overflow-hidden relative">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/10 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="font-bold text-foreground text-lg line-clamp-2">{event.title}</h3>
          <button
            onClick={() => onDelete(event.id)}
            className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Event details */}
        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 text-accent" />
            <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {event.isPublic ? (
              <>
                <Globe className="w-4 h-4 text-accent" />
                <span>Public Event</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 text-accent" />
                <span>Private Event</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4 text-accent" />
            <span>{event.attendees} registered</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <a
            href={event.link}
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-2 px-3 rounded-lg transition-all text-sm text-center"
          >
            View Event
          </a>
          <button className="px-3 py-2 bg-secondary hover:bg-secondary/80 text-foreground rounded-lg transition-all">
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
