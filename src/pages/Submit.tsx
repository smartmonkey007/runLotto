import SubmitForm from '../components/SubmitForm'

export default function Submit() {
  return (
    <div 
      className="min-h-screen py-12"
      style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.97), rgba(255,255,255,0.97)), url(https://images.unsplash.com/photo-1483721310020-03333e577078?w=1600&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gray-900">
            Submit a Lottery
          </h1>
          <p className="text-lg text-gray-600">
            Know of a race lottery? Share it with the running community!
          </p>
        </div>

        <SubmitForm />
      </div>
    </div>
  )
}
