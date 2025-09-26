'use client'

import { useState } from 'react'

export default function NewsTab() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All News' },
    { id: 'market', name: 'Market Updates' },
    { id: 'tech', name: 'Technology' },
    { id: 'crypto', name: 'Cryptocurrency' },
    { id: 'real-estate', name: 'Real Estate' },
  ]

  const newsArticles = [
    {
      id: 1,
      title: 'Tech Stocks Rally as AI Investments Surge',
      excerpt: 'Major technology companies see significant gains as artificial intelligence investments reach record levels...',
      category: 'tech',
      author: 'Sarah Chen',
      timeAgo: '2 hours ago',
      readTime: '5 min read',
      image: '/api/placeholder/300/200',
      trending: true
    },
    {
      id: 2,
      title: 'Federal Reserve Signals Potential Rate Cuts',
      excerpt: 'The Federal Reserve hints at possible interest rate reductions in the coming months, affecting bond markets...',
      category: 'market',
      author: 'Michael Rodriguez',
      timeAgo: '4 hours ago',
      readTime: '3 min read',
      image: '/api/placeholder/300/200'
    },
    {
      id: 3,
      title: 'Bitcoin Reaches New All-Time High',
      excerpt: 'Cryptocurrency markets experience a major rally as Bitcoin breaks through previous resistance levels...',
      category: 'crypto',
      author: 'Alex Thompson',
      timeAgo: '6 hours ago',
      readTime: '4 min read',
      image: '/api/placeholder/300/200',
      trending: true
    },
    {
      id: 4,
      title: 'Commercial Real Estate Market Shows Recovery Signs',
      excerpt: 'Office and retail property values begin to stabilize after months of decline, signaling potential recovery...',
      category: 'real-estate',
      author: 'Jennifer Walsh',
      timeAgo: '8 hours ago',
      readTime: '6 min read',
      image: '/api/placeholder/300/200'
    },
    {
      id: 5,
      title: 'Private Equity Deals Reach Record Volume',
      excerpt: 'Private equity firms complete more deals in Q3 than any previous quarter, driven by technology investments...',
      category: 'market',
      author: 'David Park',
      timeAgo: '12 hours ago',
      readTime: '7 min read',
      image: '/api/placeholder/300/200'
    }
  ]

  const filteredNews = selectedCategory === 'all' 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory)

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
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

      {/* News Articles */}
      <div className="space-y-4">
        {filteredNews.map((article) => (
          <article key={article.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    {categories.find(cat => cat.id === article.category)?.name}
                  </span>
                  {article.trending && (
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                      </svg>
                      Trending
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>{article.readTime}</span>
                  <span>•</span>
                  <span>{article.timeAgo}</span>
                </div>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                {article.title}
              </h2>
              
              <p className="text-gray-600 mb-4 line-clamp-2">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">
                      {article.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{article.author}</div>
                    <div className="text-xs text-gray-500">Investment Analyst</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors">
          Load More Articles
        </button>
      </div>
    </div>
  )
}
