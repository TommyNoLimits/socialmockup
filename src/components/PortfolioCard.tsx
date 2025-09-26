export default function PortfolioCard() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="space-y-4">
        <div className="text-sm text-gray-500">Sep 26</div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">Hello, tom</h1>
          <p className="text-lg text-gray-700">
            Your portfolio is up{' '}
            <span className="text-green-600 font-bold">+60.50%</span>{' '}
            in the last 3 months
          </p>
        </div>
      </div>
    </div>
  )
}
