'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import NewsTab from '@/components/social/NewsTab'
import ChatTab from '@/components/social/ChatTab'
import DMTab from '@/components/social/DMTab'
import GroupsTab from '@/components/social/GroupsTab'

export default function SocialPage() {
  const [activeTab, setActiveTab] = useState('news')

  const tabs = [
    { id: 'news', name: 'News', icon: 'newspaper' },
    { id: 'chat', name: 'AI Chat', icon: 'chat' },
    { id: 'dms', name: 'Messages', icon: 'mail' },
    { id: 'groups', name: 'Groups', icon: 'users' },
  ]

  const getIcon = (iconName: string) => {
    const iconClass = "w-5 h-5"
    
    switch (iconName) {
      case 'newspaper':
        return (
          <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        )
      case 'chat':
        return (
          <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )
      case 'mail':
        return (
          <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        )
      case 'users':
        return (
          <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
          </svg>
        )
      default:
        return null
    }
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'news':
        return <NewsTab />
      case 'chat':
        return <ChatTab />
      case 'dms':
        return <DMTab />
      case 'groups':
        return <GroupsTab />
      default:
        return <NewsTab />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      
      {/* Main Content - Full Width */}
      <main className="p-6">
          {/* Tab Navigation */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6" aria-label="Tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
                  >
                    {getIcon(tab.icon)}
                    <span>{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

        {/* Tab Content */}
        {renderActiveTab()}
      </main>
    </div>
  )
}
