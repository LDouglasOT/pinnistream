'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, Heart } from 'lucide-react'

const MOCK_MESSAGES = [
  { id: 1, user: 'Alex Chen', avatar: '👨‍💻', message: 'Great content so far!', timestamp: '2:34 PM', likes: 5 },
  { id: 2, user: 'Sarah Smith', avatar: '👩‍💼', message: 'Can you explain the async/await part more?', timestamp: '2:35 PM', likes: 3 },
  { id: 3, user: 'Mike Johnson', avatar: '👨‍🎓', message: 'This is exactly what I needed to learn', timestamp: '2:36 PM', likes: 8 },
  { id: 4, user: 'Emma Wilson', avatar: '👩‍🔬', message: 'Love the examples!', timestamp: '2:37 PM', likes: 2 },
  { id: 5, user: 'James Davis', avatar: '👨‍💼', message: 'When will the recording be available?', timestamp: '2:38 PM', likes: 4 },
]

export default function ChatTab({ user, eventId }) {
  const [messages, setMessages] = useState(MOCK_MESSAGES)
  const [input, setInput] = useState('')
  const [likedMessages, setLikedMessages] = useState(new Set())
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMessage = {
      id: messages.length + 1,
      user: user.displayName || 'You',
      avatar: '🧑',
      message: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      likes: 0,
    }

    setMessages([...messages, newMessage])
    setInput('')
  }

  const handleLikeMessage = (id) => {
    const newLiked = new Set(likedMessages)
    if (newLiked.has(id)) {
      newLiked.delete(id)
    } else {
      newLiked.add(id)
    }
    setLikedMessages(newLiked)

    setMessages(messages.map(msg =>
      msg.id === id ? { ...msg, likes: newLiked.has(id) ? msg.likes + 1 : msg.likes - 1 } : msg
    ))
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className="group">
            <div className="flex gap-3">
              <div className="text-2xl flex-shrink-0">{msg.avatar}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-foreground text-sm">{msg.user}</span>
                  <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                </div>
                <p className="text-sm text-foreground break-words">{msg.message}</p>
                <div className="mt-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleLikeMessage(msg.id)}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-xs transition-colors ${
                      likedMessages.has(msg.id)
                        ? 'bg-accent/20 text-accent'
                        : 'bg-secondary hover:bg-secondary/80 text-muted-foreground'
                    }`}
                  >
                    <Heart className="w-3 h-3" fill={likedMessages.has(msg.id) ? 'currentColor' : 'none'} />
                    <span>{msg.likes}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-border p-4 bg-secondary/30">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Send a message..."
            className="flex-1 px-3 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:border-accent text-sm text-foreground placeholder-muted-foreground"
          />
          <button
            type="submit"
            className="p-2 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg transition-colors flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
