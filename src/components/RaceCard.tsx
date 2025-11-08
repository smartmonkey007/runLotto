import { Lottery } from '../types'
import { formatDate, getDaysUntil } from '../lib/utils'

interface RaceCardProps {
  lottery: Lottery
}

export default function RaceCard({ lottery }: RaceCardProps) {
  const daysUntilClose = getDaysUntil(lottery.closeDate)
  const isClosingSoon = daysUntilClose <= 7 && daysUntilClose > 0
  const isClosed = daysUntilClose < 0

  const typeColors = {
    trail: 'bg-trail-100 text-trail-800 border-trail-300',
    road: 'bg-road-100 text-road-800 border-road-300',
  }

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className={`h-2 ${lottery.type === 'trail' ? 'bg-gradient-to-r from-trail-400 to-trail-600' : 'bg-gradient-to-r from-road-400 to-road-600'}`} />
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-display font-bold text-gray-900 flex-1">
            {lottery.name}
          </h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${typeColors[lottery.type]}`}>
            {lottery.type === 'trail' ? '🏔️ Trail' : '🏙️ Road'}
          </span>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {lottery.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm">
            <span className="text-gray-500 w-24">Distance:</span>
            <span className="font-semibold text-gray-900">{lottery.distance}</span>
          </div>
          <div className="flex items-center text-sm">
            <span className="text-gray-500 w-24">Opens:</span>
            <span className="font-medium text-gray-700">{formatDate(lottery.openDate)}</span>
          </div>
          <div className="flex items-center text-sm">
            <span className="text-gray-500 w-24">Closes:</span>
            <span className="font-medium text-gray-700">{formatDate(lottery.closeDate)}</span>
          </div>
        </div>

        {isClosingSoon && (
          <div className="mb-4 px-3 py-2 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-sm text-orange-800 font-semibold">
              ⚠️ Closing in {daysUntilClose} day{daysUntilClose !== 1 ? 's' : ''}!
            </p>
          </div>
        )}

        {isClosed && (
          <div className="mb-4 px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg">
            <p className="text-sm text-gray-600 font-semibold">
              ❌ Lottery closed
            </p>
          </div>
        )}

        {lottery.eligibility && (
          <div className="mb-4 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-800">
              <strong>Eligibility:</strong> {lottery.eligibility}
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <a
            href={lottery.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-colors text-sm"
          >
            Enter Lottery
          </a>
          <a
            href={lottery.infoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors text-sm"
          >
            Info
          </a>
        </div>
      </div>
    </div>
  )
}
