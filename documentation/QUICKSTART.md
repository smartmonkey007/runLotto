# 🏃 Running Lottery Alerts - Quick Start

## Overview
Full-stack TypeScript web app to track trail and road marathon lotteries.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Routing**: React Router v6
- **Backend**: Vercel Serverless Functions (API Routes)
- **Database**: PostgreSQL with Prisma ORM
- **Deployment**: Vercel

---

## 🚀 Quick Setup (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
Edit `.env` file with your PostgreSQL connection:
```bash
DATABASE_URL="postgresql://user:password@localhost:5432/runlotto"
```

### 3. Set Up Database
```bash
npm run db:generate  # Generate Prisma Client
npm run db:push      # Create tables
npm run db:seed      # Add sample data
```

### 4. Run Development Servers

**Terminal 1 - API Server:**
```bash
npm run dev:api
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

---

## 📂 Project Structure

```
runLotto/
├── api/                      # Serverless API routes
│   ├── lotteries/
│   │   ├── index.ts         # GET/POST /api/lotteries
│   │   └── next.ts          # GET /api/lotteries/next
│   └── notify.ts            # POST /api/notify
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data
├── src/
│   ├── components/          # Reusable components
│   │   ├── Header.tsx
│   │   ├── RaceCard.tsx
│   │   ├── RaceList.tsx
│   │   ├── Button.tsx
│   │   ├── FormInput.tsx
│   │   ├── SubmitForm.tsx
│   │   └── NotifyForm.tsx
│   ├── pages/              # Route pages
│   │   ├── Home.tsx
│   │   ├── Lotteries.tsx
│   │   ├── Submit.tsx
│   │   └── Notify.tsx
│   ├── lib/                # Utilities
│   │   ├── api.ts
│   │   └── utils.ts
│   ├── types/              # TypeScript types
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
└── public/                 # Static assets
```

---

## 🎨 Features

### Pages
- **/** - Home page with featured next trail & road lotteries
- **/lotteries** - Browse all lotteries with filtering
- **/submit** - Submit a new lottery
- **/notify** - Email signup for notifications

### Components
- `<Header />` - Navigation bar
- `<RaceCard />` - Display individual lottery
- `<RaceList />` - Grid with filtering (All/Trail/Road)
- `<Button />` - Primary/secondary button variants
- `<FormInput />` - Form field with label & validation
- `<SubmitForm />` - Submit new lottery
- `<NotifyForm />` - Email subscription

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/lotteries` | Get all lotteries |
| POST | `/api/lotteries` | Submit new lottery |
| GET | `/api/lotteries/next` | Get next trail & road lottery |
| POST | `/api/notify` | Email signup |

---

## 🔧 Development Commands

```bash
# Development
npm run dev              # Start Vite dev server (port 3000)
npm run dev:api          # Start API server (port 3001)

# Database
npm run db:generate      # Generate Prisma Client
npm run db:push          # Push schema to database
npm run db:seed          # Seed with sample data
npm run db:studio        # Open Prisma Studio

# Build & Deploy
npm run build            # Build for production
npm run preview          # Preview production build
vercel --prod            # Deploy to Vercel

# Utilities
npm run lint             # Run ESLint
npm run setup            # Run setup script
```

---

## 🗄️ Database Schema

### `lotteries` table
- `id`: UUID
- `name`: Race name
- `type`: 'road' | 'trail'
- `open_date`: Lottery opens
- `close_date`: Lottery closes
- `url`: Entry link
- `info_url`: Race website
- `distance`: Race distance
- `description`: Race details
- `eligibility`: Entry requirements (optional)
- `created_at`: Timestamp

### `emails` table
- `id`: UUID
- `email`: Email address (unique)
- `created_at`: Timestamp

---

## 🎯 Sample Data

The seed script includes 6 races:
- **Trail**: Western States 100, Hardrock 100, UTMB
- **Road**: Boston Marathon, NYC Marathon, Chicago Marathon

---

## 🚢 Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to vercel.com/new
   - Import your repository
   - Add environment variables (DATABASE_URL, etc.)

3. **Set Up Database**
   ```bash
   vercel env pull
   npm run db:push
   npm run db:seed
   ```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

---

## 🎨 Design Philosophy

- **Trail Running**: Nature, mountains, wilderness (green color scheme)
- **Road Running**: Urban, energy, crowds (purple color scheme)
- **Inspiration**: Strava, On Running, Tracksmith
- **Mobile-first**: Fully responsive design
- **Modern**: Clean, minimalist, motivating

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

### Database Connection Error
- Check `.env` has correct DATABASE_URL
- Ensure PostgreSQL is running
- Verify database exists

### Prisma Client Error
```bash
npm run db:generate
```

### Build Errors
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Vercel Docs](https://vercel.com/docs)
- [React Router](https://reactrouter.com)

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📝 License

MIT License - feel free to use this project for your own purposes.

---

Built with ❤️ for the running community
