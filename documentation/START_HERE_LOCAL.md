# 🚀 Quick Start with Neon Database

## ✅ Setup Complete!

Your Running Lottery Alerts app is now configured with your Neon PostgreSQL database.

---

## 📊 Database Status

- **Database**: Neon PostgreSQL (Cloud-hosted)
- **Tables Created**: ✅ lotteries, emails
- **Sample Data**: ✅ 4 race lotteries seeded
- **Connection**: ✅ Connected and verified

---

## 🏃 Running the Application

### Terminal 1 - Start API Server
```bash
npm run dev:api
```
This starts the backend API server on **http://localhost:3001**

### Terminal 2 - Start Frontend
```bash
npm run dev
```
This starts the React frontend on **http://localhost:3000** (or 5173)

---

## 🔧 Your Neon Database Configuration

Your `.env` file is configured with:
- **DATABASE_URL**: Pooled connection (recommended for app queries)
- **DATABASE_URL_UNPOOLED**: Direct connection (for migrations)
- **POSTGRES_PRISMA_URL**: Optimized for Prisma with timeouts

---

## 🧪 Test Your Setup

### 1. Check API Server
```bash
curl http://localhost:3001/api/lotteries
```

### 2. Check Next Lotteries
```bash
curl http://localhost:3001/api/lotteries/next
```

### 3. Open Prisma Studio (Database GUI)
```bash
npm run db:studio
```
Opens at **http://localhost:5555**

---

## 📝 Available Commands

```bash
# Database Management
npm run db:generate    # Generate Prisma Client
npm run db:push        # Push schema changes to Neon
npm run db:seed        # Add sample data
npm run db:studio      # Open database GUI

# Development
npm run dev           # Start frontend
npm run dev:api       # Start API server

# Build & Deploy
npm run build         # Build for production
```

---

## 🎯 Sample Data Included

Your database now has 4 race lotteries:

**Trail Races:**
1. Western States 100 (Closes: Dec 8, 2025)
2. Hardrock 100 (Closes: Feb 1, 2026)

**Road Races:**
3. Boston Marathon (Closes: Sep 22, 2025)
4. NYC Marathon (Closes: Feb 15, 2026)
