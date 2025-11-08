import type { VercelRequest, VercelResponse } from '@vercel/node'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const now = new Date()

    // Get next trail lottery (closest closing date that hasn't passed)
    const nextTrail = await prisma.lottery.findFirst({
      where: {
        type: 'trail',
        status: 'approved',
        closeDate: {
          gte: now,
        },
      },
      orderBy: {
        closeDate: 'asc',
      },
    })

    // Get next road lottery
    const nextRoad = await prisma.lottery.findFirst({
      where: {
        type: 'road',
        status: 'approved',
        closeDate: {
          gte: now,
        },
      },
      orderBy: {
        closeDate: 'asc',
      },
    })

    const result = {
      trail: nextTrail ? {
        ...nextTrail,
        openDate: nextTrail.openDate.toISOString(),
        closeDate: nextTrail.closeDate.toISOString(),
        createdAt: nextTrail.createdAt.toISOString(),
      } : null,
      road: nextRoad ? {
        ...nextRoad,
        openDate: nextRoad.openDate.toISOString(),
        closeDate: nextRoad.closeDate.toISOString(),
        createdAt: nextRoad.createdAt.toISOString(),
      } : null,
    }

    return res.status(200).json(result)
  } catch (error) {
    console.error('API Error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  } finally {
    await prisma.$disconnect()
  }
}
