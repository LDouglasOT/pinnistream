'use client'

import { Eye, Trash2, Globe, Lock, Users, Calendar } from 'lucide-react'

export default function EventTable({ events, onDelete }) {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Event</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Type</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Attendees</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Stream</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event, idx) => (
              <tr
                key={event.id}
                className={`border-b border-border hover:bg-secondary/30 transition-colors ${idx === events.length - 1 ? 'border-b-0' : ''}`}
              >
                <td className="px-6 py-4">
                  <p className="font-medium text-foreground line-clamp-2">{event.title}</p>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-accent" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    {event.isPublic ? (
                      <>
                        <Globe className="w-4 h-4 text-accent" />
                        <span className="text-foreground">Public</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4 text-accent" />
                        <span className="text-foreground">Private</span>
                      </>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2 text-foreground">
                    <Users className="w-4 h-4 text-accent" />
                    {event.attendees}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">
                  {event.streamKey && (
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground">
                        <span className="font-mono text-accent">{event.streamKey?.slice(0, 15)}...</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <a href={event.playbackUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                          View Stream
                        </a>
                      </div>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <a
                      href={event.link}
                      className="p-2 hover:bg-secondary text-foreground rounded-lg transition-colors"
                      title="View event"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => onDelete(event.id)}
                      className="p-2 hover:bg-destructive/10 text-muted-foreground hover:text-destructive rounded-lg transition-colors"
                      title="Delete event"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
