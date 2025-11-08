# 🏃 Running Lottery Alerts

A full-stack TypeScript web application to help runners track upcoming trail and road marathon lotteries.

![Tech Stack](https://img.shields.io/badge## 📚 Documentation

For detailed information about the project, see the following guides:

- **[AGENTS.md](./AGENTS.md)** - Comprehensive guide for AI agents working on this project, including component rules and coding standards
- **[Architecture](./documentation/ARCHITECTURE.md)** - Technical architecture and system design
- **[Approval System](./documentation/APPROVAL_SYSTEM.md)** - Content moderation and review workflow
- **[Quick Start](./documentation/QUICKSTART.md)** - Fast setup for experienced developers
- **[Getting Started](./documentation/START_HERE.md)** - Complete setup guide for production deployment
- **[Local Development](./documentation/START_HERE_LOCAL.md)** - Guide for local development setup
- **[Deployment](./documentation/DEPLOYMENT.md)** - Deployment instructions and best practices
- **[Database Switching](./documentation/DATABASE_SWITCHING.md)** - How to switch between database providers
- **[Project Summary](./documentation/PROJECT_SUMMARY.md)** - Overview of the project scope and featurescript-blue)
![Database](https://img.shields.io/badge/Database-Vercel_Postgres-green)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-black)

## 🔧 Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS + React Router
- **Backend**: Vercel Serverless Functions (API Routes)
- **Database**: Vercel Postgres with Prisma ORM
- **Deployment**: Vercel

## 📁 Project Structure

```
runLotto/
├── api/                      # Serverless API routes
│   ├── lotteries/
│   │   ├── index.ts         # GET /api/lotteries
│   │   └── next.ts          # GET /api/lotteries/next
│   └── notify.ts            # POST /api/notify
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data
├── src/
│   ├── components/          # Reusable React components
│   ├── pages/              # Page components
│   ├── types/              # TypeScript types
│   ├── lib/                # Utilities
│   ├── App.tsx
│   └── main.tsx
├── documentation/           # Project documentation
│   ├── ARCHITECTURE.md     # System architecture
│   ├── DEPLOYMENT.md       # Deployment guide
│   ├── QUICKSTART.md       # Quick reference
│   ├── PROJECT_SUMMARY.md  # Project overview
│   ├── START_HERE.md       # Getting started
│   └── START_HERE_LOCAL.md # Local setup
├── public/                 # Static assets
├── README.md               # This file
├── AGENTS.md               # AI development guide
└── index.html
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Local Development (SQLite - Fastest Setup)

1. **Clone and install:**
```bash
git clone <your-repo>
cd runLotto
npm install
```

2. **One-command setup:**
```bash
chmod +x setup-local.sh
./setup-local.sh
```

This will:
- Create a local `.env` file with SQLite configuration
- Install dependencies
- Set up a local SQLite database (`dev.db`)
- Seed sample lottery data

3. **Run development servers:**

Terminal 1 (API):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run dev
```

Visit `http://localhost:5173`

### Useful Development Commands

```bash
npm run db:studio      # Open Prisma Studio (GUI for database)
npm run dev:local      # Push DB schema + seed + start server
npm run db:seed        # Re-seed database with fresh data
```

## 📊 Database Schema

### Lotteries Table
- `id`: UUID (Primary key)
- `name`: Race name
- `type`: 'road' or 'trail'
- `open_date`: When lottery opens
- `close_date`: When lottery closes
- `url`: Link to enter lottery
- `info_url`: Link to race website
- `distance`: Race distance (e.g., "100K", "Marathon")
- `description`: Race description
- `eligibility`: Entry requirements (optional)
- `created_at`: Timestamp

### Emails Table
- `id`: UUID (Primary key)
- `email`: Email address (unique)
- `created_at`: Timestamp

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/lotteries` | Get all lotteries |
| GET | `/api/lotteries/next` | Get next trail & road lottery |
| POST | `/api/lotteries` | Submit a new lottery |
| POST | `/api/notify` | Sign up for email notifications |

## 🎨 Pages

- **/** - Home page with featured next trail and road lotteries
- **/lotteries** - Browse all lotteries with filtering
- **/submit** - Submit a new lottery
- **/notify** - Sign up for email notifications

## 🚢 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Link your project**:
```bash
vercel link
```

3. **Add environment variables** in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add your `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, etc.

4. **Deploy**:
```bash
vercel --prod
```

### Vercel Postgres Setup

1. Go to your Vercel project dashboard
2. Navigate to Storage → Create Database → Postgres
3. Copy the connection strings to your environment variables
4. Run migrations: `vercel env pull .env.local && npm run db:push`

## 🧪 Development Commands

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:seed      # Seed database with data
npm run db:studio    # Open Prisma Studio
```

## 🎨 Design Philosophy

The design blends trail running aesthetics (nature, mountains, wilderness) with road racing (urban, energy, crowds) to create a motivating and beautiful experience inspired by brands like Strava, On Running, and Tracksmith.

## � Documentation

For detailed information about the project, see the following guides:

- **[AGENTS.md](./AGENTS.md)** - Comprehensive guide for AI agents working on this project, including component rules and coding standards
- **[Architecture](./documentation/ARCHITECTURE.md)** - Technical architecture and system design
- **[Quick Start](./documentation/QUICKSTART.md)** - Fast setup for experienced developers
- **[Getting Started](./documentation/START_HERE.md)** - Complete setup guide for production deployment
- **[Local Development](./documentation/START_HERE_LOCAL.md)** - Guide for local development setup
- **[Deployment](./documentation/DEPLOYMENT.md)** - Deployment instructions and best practices
- **[Database Switching](./documentation/DATABASE_SWITCHING.md)** - How to switch between database providers
- **[Project Summary](./documentation/PROJECT_SUMMARY.md)** - Overview of the project scope and features

## �📝 License

MIT

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

---

Built with ❤️ for the running community
