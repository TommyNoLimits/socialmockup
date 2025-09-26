'use client'

import { useState } from 'react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'other'
  timestamp: Date
  read: boolean
}

interface Conversation {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: Date
  unreadCount: number
  online: boolean
  messages: Message[]
}

export default function DMTab() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')

  const conversations: Conversation[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      avatar: 'SC',
      lastMessage: 'Thanks for the tip about the tech stocks!',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      unreadCount: 2,
      online: true,
      messages: [
        {
          id: '1',
          text: 'Hey! I saw your portfolio performance, great work!',
          sender: 'other',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
          read: true
        },
        {
          id: '2',
          text: 'Thanks! The tech sector has been performing really well lately.',
          sender: 'user',
          timestamp: new Date(Date.now() - 1000 * 60 * 60),
          read: true
        },
        {
          id: '3',
          text: 'Do you have any recommendations for AI stocks?',
          sender: 'other',
          timestamp: new Date(Date.now() - 1000 * 60 * 45),
          read: true
        },
        {
          id: '4',
          text: 'I\'ve been looking at NVIDIA and Microsoft for AI exposure.',
          sender: 'user',
          timestamp: new Date(Date.now() - 1000 * 60 * 30),
          read: true
        },
        {
          id: '5',
          text: 'Thanks for the tip about the tech stocks!',
          sender: 'other',
          timestamp: new Date(Date.now() - 1000 * 60 * 30),
          read: false
        }
      ]
    },
    {
      id: '2',
      name: 'Michael Rodriguez',
      avatar: 'MR',
      lastMessage: 'The market analysis looks solid.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      unreadCount: 0,
      online: false,
      messages: [
        {
          id: '1',
          text: 'I\'ve been following your investment strategy, very impressive.',
          sender: 'other',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
          read: true
        },
        {
          id: '2',
          text: 'Thank you! I focus on long-term value investing.',
          sender: 'user',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
          read: true
        },
        {
          id: '3',
          text: 'The market analysis looks solid.',
          sender: 'other',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
          read: true
        }
      ]
    },
    {
      id: '3',
      name: 'Alex Thompson',
      avatar: 'AT',
      lastMessage: 'Let\'s discuss the crypto market trends.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
      unreadCount: 1,
      online: true,
      messages: [
        {
          id: '1',
          text: 'Let\'s discuss the crypto market trends.',
          sender: 'other',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
          read: false
        }
      ]
    },
    {
      id: '4',
      name: 'Jennifer Walsh',
      avatar: 'JW',
      lastMessage: 'The real estate market is showing signs of recovery.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      unreadCount: 0,
      online: false,
      messages: [
        {
          id: '1',
          text: 'The real estate market is showing signs of recovery.',
          sender: 'other',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
          read: true
        }
      ]
    }
  ]

  const selectedConv = conversations.find(conv => conv.id === selectedConversation)

  const formatTime = (date: Date) => {
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    
    if (diffInHours < 1) {
      const minutes = Math.floor(diffInHours * 60)
      return `${minutes}m ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      return `${Math.floor(diffInHours / 24)}d ago`
    }
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConv) return
    
    // In a real app, this would send to a backend
    console.log('Sending message:', newMessage)
    setNewMessage('')
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[600px] flex">
      {/* Conversations List */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Messages</h3>
          <p className="text-sm text-gray-500">{conversations.length} conversations</p>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conversation) => (
            <div
              key={conversation.id}
              onClick={() => setSelectedConversation(conversation.id)}
              className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                selectedConversation === conversation.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">
                      {conversation.avatar}
                    </span>
                  </div>
                  {conversation.online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900 truncate">
                      {conversation.name}
                    </h4>
                    <span className="text-xs text-gray-500">
                      {formatTime(conversation.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">
                    {conversation.lastMessage}
                  </p>
                </div>
                
                {conversation.unreadCount > 0 && (
                  <div className="w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                    {conversation.unreadCount}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConv ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">
                      {selectedConv.avatar}
                    </span>
                  </div>
                  {selectedConv.online && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{selectedConv.name}</h3>
                  <p className="text-sm text-gray-500">
                    {selectedConv.online ? 'Online' : 'Last seen ' + formatTime(selectedConv.timestamp)}
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedConv.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-500">Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
