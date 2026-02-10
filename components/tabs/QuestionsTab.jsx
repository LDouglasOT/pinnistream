'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, ThumbsUp, MessageCircle } from 'lucide-react'

const MOCK_QUESTIONS = [
  {
    id: 1,
    user: 'Sarah Smith',
    avatar: '👩‍💼',
    question: 'Can you explain the async/await pattern in more detail?',
    timestamp: '2:15 PM',
    upvotes: 12,
    answers: 2,
    isAnswered: true,
  },
  {
    id: 2,
    user: 'Mike Johnson',
    avatar: '👨‍🎓',
    question: 'What are the best practices for error handling?',
    timestamp: '2:20 PM',
    upvotes: 8,
    answers: 1,
    isAnswered: true,
  },
  {
    id: 3,
    user: 'Emma Wilson',
    avatar: '👩‍🔬',
    question: 'How does this compare to promises?',
    timestamp: '2:28 PM',
    upvotes: 5,
    answers: 0,
    isAnswered: false,
  },
]

export default function QuestionsTab({ user, eventId }) {
  const [questions, setQuestions] = useState(MOCK_QUESTIONS)
  const [input, setInput] = useState('')
  const [upvotedQuestions, setUpvotedQuestions] = useState(new Set())
  const inputRef = useRef(null)

  const handleAskQuestion = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const newQuestion = {
      id: questions.length + 1,
      user: user.displayName || 'You',
      avatar: '🧑',
      question: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      upvotes: 0,
      answers: 0,
      isAnswered: false,
    }

    setQuestions([newQuestion, ...questions])
    setInput('')
    inputRef.current?.focus()
  }

  const handleUpvoteQuestion = (id) => {
    const newUpvoted = new Set(upvotedQuestions)
    if (newUpvoted.has(id)) {
      newUpvoted.delete(id)
    } else {
      newUpvoted.add(id)
    }
    setUpvotedQuestions(newUpvoted)

    setQuestions(questions.map(q =>
      q.id === id ? { ...q, upvotes: newUpvoted.has(id) ? q.upvotes + 1 : q.upvotes - 1 } : q
    ))
  }

  return (
    <div className="flex flex-col h-full">
      {/* Questions list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {questions.map(q => (
          <div
            key={q.id}
            className="p-3 bg-secondary/30 rounded-lg border border-border hover:border-accent/50 transition-colors"
          >
            <div className="flex gap-3">
              <div className="text-xl flex-shrink-0">{q.avatar}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-foreground text-xs sm:text-sm">{q.user}</span>
                  <span className="text-xs text-muted-foreground">{q.timestamp}</span>
                </div>
                <p className="text-sm text-foreground break-words mb-2">{q.question}</p>
                
                {/* Stats and actions */}
                <div className="flex items-center gap-2 text-xs">
                  <button
                    onClick={() => handleUpvoteQuestion(q.id)}
                    className={`flex items-center gap-1 px-2 py-1 rounded transition-colors ${
                      upvotedQuestions.has(q.id)
                        ? 'bg-accent/20 text-accent'
                        : 'bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <ThumbsUp className="w-3 h-3" />
                    <span>{q.upvotes}</span>
                  </button>

                  <div className="flex items-center gap-1 px-2 py-1 rounded bg-secondary/50 text-muted-foreground">
                    <MessageCircle className="w-3 h-3" />
                    <span>{q.answers}</span>
                  </div>

                  {q.isAnswered && (
                    <div className="ml-auto px-2 py-1 bg-accent/20 text-accent rounded text-xs font-medium">
                      ✓ Answered
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input area */}
      <div className="border-t border-border p-4 bg-secondary/30">
        <form onSubmit={handleAskQuestion} className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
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
