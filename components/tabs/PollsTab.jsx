'use client'

import { useState } from 'react'

const MOCK_POLLS = [
  {
    id: 1,
    question: 'What is your experience level with JavaScript?',
    options: [
      { id: 1, text: 'Beginner', votes: 45, percentage: 35 },
      { id: 2, text: 'Intermediate', votes: 62, percentage: 48 },
      { id: 3, text: 'Advanced', votes: 12, percentage: 9 },
      { id: 4, text: 'Expert', votes: 10, percentage: 8 },
    ],
    totalVotes: 129,
    voted: false,
  },
  {
    id: 2,
    question: 'Would you recommend this event to others?',
    options: [
      { id: 1, text: 'Yes, definitely!', votes: 98, percentage: 75 },
      { id: 2, text: 'Maybe', votes: 28, percentage: 21 },
      { id: 3, text: 'No', votes: 4, percentage: 3 },
    ],
    totalVotes: 130,
    voted: true,
    votedOption: 1,
  },
]

export default function PollsTab({ user, eventId }) {
  const [polls, setPolls] = useState(MOCK_POLLS)

  const handleVote = (pollId, optionId) => {
    setPolls(polls.map(poll => {
      if (poll.id === pollId && !poll.voted) {
        return {
          ...poll,
          voted: true,
          votedOption: optionId,
          options: poll.options.map(opt =>
            opt.id === optionId
              ? { ...opt, votes: opt.votes + 1, percentage: Math.round(((opt.votes + 1) / (poll.totalVotes + 1)) * 100) }
              : { ...opt, percentage: Math.round((opt.votes / (poll.totalVotes + 1)) * 100) }
          ),
          totalVotes: poll.totalVotes + 1,
        }
      }
      return poll
    }))
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-6">
      {polls.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="text-4xl mb-3">📊</div>
          <p className="text-muted-foreground text-sm">No active polls yet</p>
        </div>
      ) : (
        polls.map(poll => (
          <div key={poll.id} className="space-y-4">
            {/* Question */}
            <h3 className="font-semibold text-foreground text-sm">{poll.question}</h3>

            {/* Options */}
            <div className="space-y-2">
              {poll.options.map(option => (
                <button
                  key={option.id}
                  onClick={() => handleVote(poll.id, option.id)}
                  disabled={poll.voted}
                  className={`w-full text-left group ${poll.voted ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-3 p-2 rounded-lg transition-colors" style={{
                    backgroundColor: poll.voted && poll.votedOption === option.id ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.05)',
                  }}>
                    {/* Radio button / checkmark */}
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      poll.voted && poll.votedOption === option.id
                        ? 'border-accent bg-accent/20'
                        : 'border-border group-hover:border-accent'
                    }`}>
                      {poll.voted && poll.votedOption === option.id && (
                        <div className="w-2.5 h-2.5 rounded-full bg-accent"></div>
                      )}
                    </div>

                    {/* Option text and progress */}
                    <div className="flex-1 min-w-0">
                      <div className="relative mb-1">
                        <div className="absolute inset-0 bg-accent/20 rounded" style={{ width: `${option.percentage}%` }}></div>
                        <p className="relative text-sm text-foreground font-medium px-2 py-1">{option.text}</p>
                      </div>
                      <div className="text-xs text-muted-foreground px-2">
                        {option.votes} votes ({option.percentage}%)
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Total votes */}
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">
                {poll.totalVotes.toLocaleString()} total votes
                {poll.voted && ' • You voted'}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
