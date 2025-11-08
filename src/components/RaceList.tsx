import { useState } from 'react'
import { Lottery, RaceType } from '../types'
import RaceCard from './RaceCard'

interface RaceListProps {
  lotteries: Lottery[]
}

export default function RaceList({ lotteries }: RaceListProps) {
  const [filter, setFilter] = useState<'all' | RaceType>('all')

  const filteredLotteries = filter === 'all' 
    ? lotteries 
    : lotteries.filter(lottery => lottery.type === filter)

  return (
    <div>
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setFilter('all')}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            filter === 'all'
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Races
        </button>
        <button
          onClick={() => setFilter('trail')}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            filter === 'trail'
              ? 'bg-trail-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          🏔️ Trail
        </button>
        <button
          onClick={() => setFilter('road')}
          className={`px-6 py-2 rounded-full font-semibold transition-all ${
            filter === 'road'
              ? 'bg-road-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          🏙️ Road
        </button>
      </div>

      {filteredLotteries.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No lotteries found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLotteries.map((lottery) => (
            <RaceCard key={lottery.id} lottery={lottery} />
          ))}
        </div>
      )}
    </div>
  )
}
