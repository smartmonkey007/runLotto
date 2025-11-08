import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3021

// Middleware
app.use(cors())
app.use(express.json())

// API Routes - simulate Vercel serverless functions
app.all('/api/lotteries', async (req, res) => {
  try {
    const handler = (await import('./api/lotteries/index.ts')).default
    await handler(req, res)
  } catch (error) {
    console.error('Error in /api/lotteries:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.all('/api/lotteries/next', async (req, res) => {
  try {
    const handler = (await import('./api/lotteries/next.ts')).default
    await handler(req, res)
  } catch (error) {
    console.error('Error in /api/lotteries/next:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.all('/api/notify', async (req, res) => {
  try {
    const handler = (await import('./api/notify.ts')).default
    await handler(req, res)
  } catch (error) {
    console.error('Error in /api/notify:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.listen(PORT, () => {
  console.log(`🚀 API server running on http://localhost:${PORT}`)
  console.log(`📊 Available endpoints:`)
  console.log(`   GET  http://localhost:${PORT}/api/lotteries`)
  console.log(`   POST http://localhost:${PORT}/api/lotteries`)
  console.log(`   GET  http://localhost:${PORT}/api/lotteries/next`)
  console.log(`   POST http://localhost:${PORT}/api/notify`)
})
