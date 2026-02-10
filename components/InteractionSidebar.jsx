'use client'

import { useState, useEffect } from 'react'
import { Send, ThumbsUp, X } from 'lucide-react'
import ChatTab from '@/components/tabs/ChatTab'
import QuestionsTab from '@/components/tabs/QuestionsTab'
import PollsTab from '@/components/tabs/PollsTab'

export default function InteractionSidebar({ activeTab, setActiveTab, user, eventId, isMobile }) {
  const tabs = [
    { id: 'chat', label: 'Chat', icon: '💬' },
    { id: 'questions', label: 'Questions', icon: '❓' },
    { id: 'polls', label: 'Polls', icon: '📊' },
  ]

  return (
    <div className="h-full flex flex-col bg-card border border-border rounded-xl backdrop-blur-xl overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-border bg-secondary/30">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-all border-b-2 ${
              activeTab === tab.id
                ? 'text-accent border-b-accent'
                : 'text-muted-foreground border-b-transparent hover:text-foreground'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {activeTab === 'chat' && <ChatTab user={user} eventId={eventId} />}
        {activeTab === 'questions' && <QuestionsTab user={user} eventId={eventId} />}
        {activeTab === 'polls' && <PollsTab user={user} eventId={eventId} />}
      </div>
    </div>
  )
}
