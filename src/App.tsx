import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Lotteries from './pages/Lotteries'
import Submit from './pages/Submit'
import Notify from './pages/Notify'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lotteries" element={<Lotteries />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="/notify" element={<Notify />} />
        </Routes>
        
        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-400">
              Built with ❤️ for the running community
            </p>
            <p className="text-gray-500 text-sm mt-2">
              © 2025 Running Lottery Alerts. Never miss a lottery deadline.
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
