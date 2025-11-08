import type { VercelRequest, VercelResponse } from '@vercel/node'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    if (req.method === 'GET') {
      // Get all approved lotteries, sorted by close date
      const lotteries = await prisma.lottery.findMany({
        where: {
          status: 'approved',
        },
        orderBy: {
          closeDate: 'asc',
        },
      })

      // Transform dates to ISO strings for JSON serialization
      const formatted = lotteries.map(lottery => ({
        ...lottery,
        openDate: lottery.openDate.toISOString(),
        closeDate: lottery.closeDate.toISOString(),
        createdAt: lottery.createdAt.toISOString(),
      }))

      return res.status(200).json(formatted)
    }

    if (req.method === 'POST') {
      // Submit a new lottery
      const { name, type, openDate, closeDate, url, infoUrl, distance, description, eligibility } = req.body

      if (!name || !type || !openDate || !closeDate || !url || !infoUrl || !distance || !description) {
        return res.status(400).json({ error: 'Missing required fields' })
      }

      const lottery = await prisma.lottery.create({
        data: {
          name,
          type,
          openDate: new Date(openDate),
          closeDate: new Date(closeDate),
          url,
          infoUrl,
          distance,
          description,
          eligibility: eligibility || null,
        },
      })

      return res.status(201).json({
        ...lottery,
        openDate: lottery.openDate.toISOString(),
        closeDate: lottery.closeDate.toISOString(),
        createdAt: lottery.createdAt.toISOString(),
      })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('API Error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  } finally {
    await prisma.$disconnect()
  }
}
