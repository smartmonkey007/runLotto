import { useEffect, useState } from 'react'
import { fetchLotteries } from '../lib/api'
import { Lottery } from '../types'
import RaceList from '../components/RaceList'

export default function Lotteries() {
  const [lotteries, setLotteries] = useState<Lottery[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadLotteries() {
      try {
        const data = await fetchLotteries()
        setLotteries(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load lotteries')
      } finally {
        setLoading(false)
      }
    }
    loadLotteries()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading lotteries...</p>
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
    <div 
      className="min-h-screen py-12"
      style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.95), rgba(255,255,255,0.95)), url(https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=1600&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gray-900">
            All Race Lotteries
          </h1>
          <p className="text-lg text-gray-600">
            Browse and filter through all upcoming trail and road race lotteries
          </p>
        </div>

        <RaceList lotteries={lotteries} />
      </div>
    </div>
  )
}
