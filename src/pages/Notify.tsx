import NotifyForm from '../components/NotifyForm'

export default function Notify() {
  return (
    <div 
      className="min-h-screen py-12"
      style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.97), rgba(255,255,255,0.97)), url(https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1600&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gray-900">
            Get Notified
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Never miss a lottery deadline. We'll send you email alerts.
          </p>
          <p className="text-gray-500">
            ✉️ New lotteries · ⏰ Closing soon · 🎉 Results
          </p>
        </div>

        <NotifyForm />
      </div>
    </div>
  )
}
