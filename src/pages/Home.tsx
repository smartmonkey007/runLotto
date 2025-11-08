import { useEffect, useState } from 'react'
import { fetchNextLotteries } from '../lib/api'
import { NextLotteries } from '../types'
import RaceCard from '../components/RaceCard'

export default function Home() {
  const [nextLotteries, setNextLotteries] = useState<NextLotteries | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadNextLotteries() {
      try {
        const data = await fetchNextLotteries()
        setNextLotteries(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load lotteries')
      } finally {
        setLoading(false)
      }
    }
    loadNextLotteries()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div 
        className="relative bg-gradient-to-br from-primary-600 via-trail-600 to-road-600 text-white py-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Running Lottery Alerts
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Track trail and road marathon lotteries. Never miss a deadline.
          </p>
          <a
            href="/lotteries"
            className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            View All Lotteries
          </a>
        </div>
      </div>

      {/* Featured Lotteries */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-display font-bold text-center mb-12 text-gray-900">
          Next Up
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Next Trail Lottery */}
          <div>
            <div className="flex items-center mb-6">
              <span className="text-3xl mr-3">🏔️</span>
              <h3 className="text-2xl font-display font-bold text-trail-700">
                Next Trail Lottery
              </h3>
            </div>
            {nextLotteries?.trail ? (
              <RaceCard lottery={nextLotteries.trail} />
            ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                <p className="text-gray-500">No upcoming trail lotteries</p>
              </div>
            )}
          </div>

          {/* Next Road Lottery */}
          <div>
            <div className="flex items-center mb-6">
              <span className="text-3xl mr-3">🏙️</span>
              <h3 className="text-2xl font-display font-bold text-road-700">
                Next Road Lottery
              </h3>
            </div>
            {nextLotteries?.road ? (
              <RaceCard lottery={nextLotteries.road} />
            ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                <p className="text-gray-500">No upcoming road lotteries</p>
              </div>
            )}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">Want to be notified when new lotteries open?</p>
          <a
            href="/notify"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Sign Up for Alerts
          </a>
        </div>
      </div>
    </div>
  )
}
