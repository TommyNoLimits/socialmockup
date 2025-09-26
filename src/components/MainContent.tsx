import PortfolioCard from './PortfolioCard'
import NotificationsCard from './NotificationsCard'
import PerformanceCard from './PerformanceCard'
import NewsCard from './NewsCard'
import MarketsCard from './MarketsCard'

export default function MainContent() {
  return (
    <main className="flex-1 p-6 space-y-6">
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PortfolioCard />
        </div>
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">$595,691</div>
            <div className="text-gray-600 text-lg">Total Portfolio Value</div>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NotificationsCard />
        <PerformanceCard />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NewsCard />
        <MarketsCard />
      </div>
    </main>
  )
}
