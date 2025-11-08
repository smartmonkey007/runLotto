import { useState, FormEvent } from 'react'
import { submitLottery } from '../lib/api'
import FormInput from './FormInput'
import Button from './Button'

export default function SubmitForm() {
  const [formData, setFormData] = useState({
    name: '',
    type: 'trail' as 'trail' | 'road',
    openDate: '',
    closeDate: '',
    url: '',
    infoUrl: '',
    distance: '',
    description: '',
    eligibility: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      await submitLottery(formData)
      setSuccess(true)
      setFormData({
        name: '',
        type: 'trail',
        openDate: '',
        closeDate: '',
        url: '',
        infoUrl: '',
        distance: '',
        description: '',
        eligibility: '',
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit lottery')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <FormInput
        label="Race Name *"
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
        placeholder="e.g., Western States 100"
      />

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Race Type *
        </label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="trail"
              checked={formData.type === 'trail'}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as 'trail' })}
              className="mr-2"
            />
            <span>🏔️ Trail</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="road"
              checked={formData.type === 'road'}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as 'road' })}
              className="mr-2"
            />
            <span>🏙️ Road</span>
          </label>
        </div>
      </div>

      <FormInput
        label="Distance *"
        type="text"
        value={formData.distance}
        onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
        required
        placeholder="e.g., 100 Miles, Marathon"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="Lottery Open Date *"
          type="date"
          value={formData.openDate}
          onChange={(e) => setFormData({ ...formData, openDate: e.target.value })}
          required
        />
        <FormInput
          label="Lottery Close Date *"
          type="date"
          value={formData.closeDate}
          onChange={(e) => setFormData({ ...formData, closeDate: e.target.value })}
          required
        />
      </div>

      <FormInput
        label="Entry URL *"
        type="url"
        value={formData.url}
        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
        required
        placeholder="https://example.com/lottery"
      />

      <FormInput
        label="Race Info URL *"
        type="url"
        value={formData.infoUrl}
        onChange={(e) => setFormData({ ...formData, infoUrl: e.target.value })}
        required
        placeholder="https://example.com"
      />

      <FormInput
        label="Description *"
        textarea
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        required
        placeholder="Brief description of the race..."
      />

      <FormInput
        label="Eligibility Requirements (Optional)"
        textarea
        value={formData.eligibility}
        onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
        placeholder="Any qualifying times or prerequisites..."
      />

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-semibold">✅ Lottery submitted successfully!</p>
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Submitting...' : 'Submit Lottery'}
      </Button>
    </form>
  )
}
