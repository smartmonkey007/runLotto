import { useState, FormEvent } from 'react'
import { subscribeEmail } from '../lib/api'
import FormInput from './FormInput'
import Button from './Button'

export default function NotifyForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      await subscribeEmail(email)
      setSuccess(true)
      setEmail('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to subscribe')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <FormInput
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="your@email.com"
        error={error}
      />

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-semibold">✅ Successfully subscribed!</p>
          <p className="text-green-700 text-sm mt-1">
            We'll notify you when new lotteries are added.
          </p>
        </div>
      )}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Subscribing...' : 'Subscribe'}
      </Button>

      <p className="mt-4 text-sm text-gray-600 text-center">
        We'll send you updates about new lottery openings and deadlines.
      </p>
    </form>
  )
}
