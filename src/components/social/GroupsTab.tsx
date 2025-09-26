'use client'

import { useState } from 'react'

interface Group {
  id: string
  name: string
  description: string
  memberCount: number
  category: string
  location: string
  image: string
  isJoined: boolean
  isRecommended: boolean
  tags: string[]
  recentActivity: string
  lastActivity: Date
}

export default function GroupsTab() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    { id: 'all', name: 'All Groups' },
    { id: 'recommended', name: 'Recommended' },
    { id: 'tech', name: 'Technology' },
    { id: 'crypto', name: 'Cryptocurrency' },
    { id: 'real-estate', name: 'Real Estate' },
    { id: 'stocks', name: 'Stock Trading' },
    { id: 'local', name: 'Local Groups' },
  ]

  const groups: Group[] = [
    {
      id: '1',
      name: 'AI Investment Enthusiasts',
      description: 'A community focused on artificial intelligence and machine learning investments. We share insights, research, and opportunities in the AI sector.',
      memberCount: 1247,
      category: 'tech',
      location: 'San Francisco, CA',
      image: '/api/placeholder/300/200',
      isJoined: false,
      isRecommended: true,
      tags: ['AI', 'Machine Learning', 'Tech Stocks', 'Innovation'],
      recentActivity: 'New discussion about NVIDIA earnings',
      lastActivity: new Date(Date.now() - 1000 * 60 * 30)
    },
    {
      id: '2',
      name: 'Crypto Traders NYC',
      description: 'New York-based cryptocurrency trading group. We discuss market trends, DeFi protocols, and trading strategies.',
      memberCount: 892,
      category: 'crypto',
      location: 'New York, NY',
      image: '/api/placeholder/300/200',
      isJoined: true,
      isRecommended: true,
      tags: ['Bitcoin', 'Ethereum', 'DeFi', 'Trading'],
      recentActivity: 'Bitcoin price analysis posted',
      lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 2)
    },
    {
      id: '3',
      name: 'Real Estate Investors Bay Area',
      description: 'Bay Area real estate investment group focusing on commercial and residential properties. We share deals, market analysis, and networking opportunities.',
      memberCount: 654,
      category: 'real-estate',
      location: 'San Francisco, CA',
      image: '/api/placeholder/300/200',
      isJoined: false,
      isRecommended: true,
      tags: ['Real Estate', 'Commercial', 'Residential', 'Bay Area'],
      recentActivity: 'New property listing shared',
      lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 4)
    },
    {
      id: '4',
      name: 'Value Investors United',
      description: 'Long-term value investing community. We focus on fundamental analysis, value stocks, and long-term wealth building strategies.',
      memberCount: 2103,
      category: 'stocks',
      location: 'Global',
      image: '/api/placeholder/300/200',
      isJoined: true,
      isRecommended: false,
      tags: ['Value Investing', 'Fundamental Analysis', 'Long-term', 'Dividends'],
      recentActivity: 'Quarterly earnings analysis posted',
      lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 6)
    },
    {
      id: '5',
      name: 'Austin Tech Investors',
      description: 'Local Austin technology investment group. We meet monthly to discuss local tech companies and investment opportunities.',
      memberCount: 234,
      category: 'local',
      location: 'Austin, TX',
      image: '/api/placeholder/300/200',
      isJoined: false,
      isRecommended: true,
      tags: ['Local', 'Tech', 'Austin', 'Networking'],
      recentActivity: 'Monthly meetup scheduled',
      lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 12)
    },
    {
      id: '6',
      name: 'Sustainable Investing Group',
      description: 'ESG and sustainable investing community. We focus on environmentally and socially responsible investment opportunities.',
      memberCount: 567,
      category: 'stocks',
      location: 'Global',
      image: '/api/placeholder/300/200',
      isJoined: false,
      isRecommended: false,
      tags: ['ESG', 'Sustainability', 'Green Energy', 'Social Impact'],
      recentActivity: 'New ESG fund analysis shared',
      lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 24)
    }
  ]

  const filteredGroups = groups.filter(group => {
    const matchesCategory = selectedCategory === 'all' || 
      (selectedCategory === 'recommended' ? group.isRecommended : group.category === selectedCategory)
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    return matchesCategory && matchesSearch
  })

  const handleJoinGroup = (groupId: string) => {
    // In a real app, this would make an API call
    console.log('Joining group:', groupId)
    // Update the group's joined status
  }

  const handleLeaveGroup = (groupId: string) => {
    // In a real app, this would make an API call
    console.log('Leaving group:', groupId)
    // Update the group's joined status
  }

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

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search groups by name, description, or tags..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.map((group) => (
          <div key={group.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            {/* Group Image */}
            <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600 relative">
              {group.isRecommended && (
                <div className="absolute top-2 right-2">
                  <span className="px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-medium rounded-full">
                    Recommended
                  </span>
                </div>
              )}
            </div>

            {/* Group Content */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{group.name}</h3>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{group.location}</span>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{group.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {group.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
                {group.tags.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                    +{group.tags.length - 3}
                  </span>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                  <span>{group.memberCount.toLocaleString()} members</span>
                </div>
                <span>{formatTime(group.lastActivity)}</span>
              </div>

              {/* Recent Activity */}
              <div className="text-xs text-gray-500 mb-4">
                <span className="font-medium">Recent:</span> {group.recentActivity}
              </div>

              {/* Action Button */}
              <div className="flex space-x-2">
                {group.isJoined ? (
                  <button
                    onClick={() => handleLeaveGroup(group.id)}
                    className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Leave Group
                  </button>
                ) : (
                  <button
                    onClick={() => handleJoinGroup(group.id)}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Join Group
                  </button>
                )}
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors">
          Load More Groups
        </button>
      </div>
    </div>
  )
}
