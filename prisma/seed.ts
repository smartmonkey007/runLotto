import { PrismaClient, RaceType, ApprovalStatus } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.email.deleteMany()
  await prisma.lottery.deleteMany()

  console.log('🌱 Seeding database...')

  const lotteries = [
    {
      name: 'Western States 100',
      type: RaceType.trail,
      status: ApprovalStatus.approved,
      openDate: new Date('2025-12-01'),
      closeDate: new Date('2025-12-08'),
      url: 'https://www.wser.org/lottery',
      infoUrl: 'https://www.wser.org',
      distance: '100 miles',
      description: 'The oldest and most prestigious 100-mile trail race in the world.',
      eligibility: 'Must have completed a 100K+ ultramarathon',
    },
    {
      name: 'Hardrock 100',
      type: RaceType.trail,
      status: ApprovalStatus.approved,
      openDate: new Date('2026-01-15'),
      closeDate: new Date('2026-02-01'),
      url: 'https://hardrock100.com/lottery',
      infoUrl: 'https://hardrock100.com',
      distance: '100 miles',
      description: 'A 100-mile ultramarathon with 33,000 feet of climb at an average elevation above 11,000 feet.',
      eligibility: 'Must have completed a 100-mile mountain race',
    },
    {
      name: 'Boston Marathon',
      type: RaceType.road,
      status: ApprovalStatus.approved,
      openDate: new Date('2025-09-15'),
      closeDate: new Date('2025-09-22'),
      url: 'https://www.baa.org/races/boston-marathon',
      infoUrl: 'https://www.baa.org',
      distance: '26.2 miles',
      description: 'The world\'s oldest annual marathon.',
      eligibility: 'Must meet Boston Qualifying time',
    },
    {
      name: 'NYC Marathon',
      type: RaceType.road,
      status: ApprovalStatus.approved,
      openDate: new Date('2026-01-10'),
      closeDate: new Date('2026-02-15'),
      url: 'https://www.nyrr.org/tcsnycmarathon',
      infoUrl: 'https://www.nyrr.org',
      distance: '26.2 miles',
      description: 'The largest marathon in the world.',
      eligibility: null,
    },
  ]

  for (const lottery of lotteries) {
    await prisma.lottery.create({ data: lottery })
  }

  console.log('✅ Database seeded successfully!')
  console.log(`   📊 Created ${lotteries.length} lotteries`)
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
