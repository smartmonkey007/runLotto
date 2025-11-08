import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🏃</span>
            <span className="font-display font-bold text-xl text-gray-900">
              Running Lottery Alerts
            </span>
          </Link>
          
          <div className="flex space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to="/lotteries"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Lotteries
            </Link>
            <Link
              to="/submit"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Submit
            </Link>
            <Link
              to="/notify"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Notify Me
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
