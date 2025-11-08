# 🏗️ Running Lottery Alerts - Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                       USER BROWSER                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         React Application (Port 3000)                │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐   │  │
│  │  │   Home     │  │ Lotteries  │  │   Submit   │   │  │
│  │  │   Page     │  │    Page    │  │    Page    │   │  │
│  │  └────────────┘  └────────────┘  └────────────┘   │  │
│  │                                                      │  │
│  │  ┌───────────────────────────────────────────────┐ │  │
│  │  │        Reusable Components                    │ │  │
│  │  │  RaceCard, RaceList, Forms, Header, Button   │ │  │
│  │  └───────────────────────────────────────────────┘ │  │
│  │                                                      │  │
│  │  ┌───────────────────────────────────────────────┐ │  │
│  │  │            React Router                       │ │  │
│  │  │      Client-Side Navigation (SPA)            │ │  │
│  │  └───────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP Requests
                     │ (fetch API)
                     ▼
┌─────────────────────────────────────────────────────────────┐
│               API SERVER (Port 3001)                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Vercel Serverless Functions               │  │
│  │  ┌────────────────┐  ┌──────────────────────────┐  │  │
│  │  │ GET /api/      │  │ POST /api/lotteries      │  │  │
│  │  │   lotteries    │  │ (Submit new lottery)     │  │  │
│  │  └────────────────┘  └──────────────────────────┘  │  │
│  │                                                      │  │
│  │  ┌────────────────┐  ┌──────────────────────────┐  │  │
│  │  │ GET /api/      │  │ POST /api/notify         │  │  │
│  │  │ lotteries/next │  │ (Email signup)           │  │  │
│  │  └────────────────┘  └──────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │ Prisma ORM
                     │ (Type-safe queries)
                     ▼
┌─────────────────────────────────────────────────────────────┐
│            PostgreSQL Database (Vercel Postgres)            │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ┌─────────────────┐        ┌─────────────────┐    │  │
│  │  │   lotteries     │        │     emails      │    │  │
│  │  │                 │        │                 │    │  │
│  │  │ - id (UUID)     │        │ - id (UUID)     │    │  │
│  │  │ - name          │        │ - email         │    │  │
│  │  │ - type          │        │ - created_at    │    │  │
│  │  │ - open_date     │        └─────────────────┘    │  │
│  │  │ - close_date    │                               │  │
│  │  │ - url           │                               │  │
│  │  │ - info_url      │                               │  │
│  │  │ - distance      │                               │  │
│  │  │ - description   │                               │  │
│  │  │ - eligibility   │                               │  │
│  │  │ - created_at    │                               │  │
│  │  └─────────────────┘                               │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

```
App.tsx (Main Container)
│
├── BrowserRouter (React Router)
│   │
│   ├── Header (Navigation)
│   │   └── Links to all pages
│   │
│   ├── Routes
│   │   │
│   │   ├── / → Home Page
│   │   │   ├── useEffect (fetch next lotteries)
│   │   │   └── Display featured RaceCard x2
│   │   │
│   │   ├── /lotteries → Lotteries Page
│   │   │   ├── useEffect (fetch all lotteries)
│   │   │   └── RaceList
│   │   │       ├── Filter buttons (All/Trail/Road)
│   │   │       └── Grid of RaceCard components
│   │   │
│   │   ├── /submit → Submit Page
│   │   │   └── SubmitForm
│   │   │       ├── FormInput x9
│   │   │       └── Button (submit)
│   │   │
│   │   └── /notify → Notify Page
│   │       └── NotifyForm
│   │           ├── FormInput (email)
│   │           └── Button (subscribe)
│   │
│   └── Footer
```

---

## Data Flow

### 1. Viewing Lotteries (GET)

```
User visits /lotteries
        ↓
React useEffect hook triggers
        ↓
fetchLotteries() called (src/lib/api.ts)
        ↓
HTTP GET → /api/lotteries
        ↓
API handler (api/lotteries/index.ts)
        ↓
Prisma query: prisma.lottery.findMany()
        ↓
PostgreSQL returns data
        ↓
Transform dates to ISO strings
        ↓
JSON response to frontend
        ↓
React state updated (setLotteries)
        ↓
RaceList renders with data
        ↓
User sees lottery cards
```

### 2. Submitting Lottery (POST)

```
User fills form on /submit
        ↓
Form validation (required fields)
        ↓
User clicks "Submit Lottery"
        ↓
submitLottery() called (src/lib/api.ts)
        ↓
HTTP POST → /api/lotteries
        ↓
API handler validates data
        ↓
Prisma create: prisma.lottery.create()
        ↓
PostgreSQL inserts new row
        ↓
Success response
        ↓
React shows success message
        ↓
Form resets
```

### 3. Email Signup (POST)

```
User enters email on /notify
        ↓
Form validation (email format)
        ↓
User clicks "Subscribe"
        ↓
subscribeEmail() called (src/lib/api.ts)
        ↓
HTTP POST → /api/notify
        ↓
API checks for duplicate email
        ↓
Prisma create: prisma.email.create()
        ↓
PostgreSQL inserts email
        ↓
Success response
        ↓
React shows confirmation
```

---

## File Dependencies

### Frontend Dependencies
```
src/main.tsx
  └── src/App.tsx
      ├── src/components/Header.tsx
      │   └── react-router-dom (Link)
      │
      └── src/pages/
          ├── Home.tsx
          │   ├── src/lib/api.ts (fetchNextLotteries)
          │   └── src/components/RaceCard.tsx
          │
          ├── Lotteries.tsx
          │   ├── src/lib/api.ts (fetchLotteries)
          │   └── src/components/RaceList.tsx
          │       └── src/components/RaceCard.tsx
          │
          ├── Submit.tsx
          │   └── src/components/SubmitForm.tsx
          │       ├── src/lib/api.ts (submitLottery)
          │       ├── src/components/FormInput.tsx
          │       └── src/components/Button.tsx
          │
          └── Notify.tsx
              └── src/components/NotifyForm.tsx
                  ├── src/lib/api.ts (subscribeEmail)
                  ├── src/components/FormInput.tsx
                  └── src/components/Button.tsx
```

### Backend Dependencies
```
api/lotteries/index.ts
  ├── @vercel/node (types)
  └── @prisma/client (database)

api/lotteries/next.ts
  ├── @vercel/node (types)
  └── @prisma/client (database)

api/notify.ts
  ├── @vercel/node (types)
  └── @prisma/client (database)
```

---

## Technology Stack Layers

```
┌─────────────────────────────────────────────┐
│           USER INTERFACE LAYER              │
│  - React Components (JSX/TSX)              │
│  - Tailwind CSS (Styling)                  │
│  - React Router (Navigation)               │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│           APPLICATION LAYER                 │
│  - React Hooks (useState, useEffect)       │
│  - Custom API client (fetch)               │
│  - Form validation                          │
│  - State management                         │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│              API LAYER                      │
│  - Vercel Serverless Functions             │
│  - Express (local dev)                      │
│  - CORS middleware                          │
│  - Request/Response handling                │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│           DATA ACCESS LAYER                 │
│  - Prisma ORM                              │
│  - Type-safe queries                        │
│  - Schema migrations                        │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│            DATABASE LAYER                   │
│  - PostgreSQL (Vercel Postgres)            │
│  - Tables: lotteries, emails                │
│  - Indexes and constraints                  │
└─────────────────────────────────────────────┘
```

---

## Build & Deployment Flow

### Development
```
Developer writes code
        ↓
Vite dev server (HMR)
        ↓
Local testing (localhost:3000)
        ↓
API server (localhost:3001)
        ↓
Local PostgreSQL
```

### Production Build
```
git push to GitHub
        ↓
Vercel detects push
        ↓
Vercel clones repository
        ↓
npm install (dependencies)
        ↓
npx prisma generate (Prisma client)
        ↓
npm run build (Vite build)
        ↓
TypeScript compilation
        ↓
Vite bundles assets
        ↓
Serverless functions deployed
        ↓
Static assets to CDN
        ↓
Environment variables injected
        ↓
Deploy complete!
        ↓
Available at: yourapp.vercel.app
```

---

## Request Flow Example

**User visits homepage:**

```
1. Browser → GET https://yourapp.vercel.app/
2. Vercel CDN → Serves index.html + JS bundle
3. React hydrates → Renders <App />
4. <Home /> mounts → useEffect fires
5. Frontend → GET https://yourapp.vercel.app/api/lotteries/next
6. Vercel → Invokes serverless function
7. Function → Connects to PostgreSQL via Prisma
8. Database → Returns next trail & road lottery
9. Function → Formats response (JSON)
10. Frontend → Receives data
11. React → Updates state
12. DOM → Renders RaceCard components
13. User → Sees lottery information
```

---

## Security Architecture

```
┌─────────────────────────────────────────────┐
│           SECURITY LAYERS                   │
├─────────────────────────────────────────────┤
│  1. HTTPS (Vercel SSL)                     │
│     - Encrypted traffic                     │
│     - Automatic certificates                │
├─────────────────────────────────────────────┤
│  2. Environment Variables                   │
│     - Database credentials hidden           │
│     - Secrets management (Vercel)           │
├─────────────────────────────────────────────┤
│  3. CORS Configuration                      │
│     - Controlled API access                 │
│     - Domain whitelisting                   │
├─────────────────────────────────────────────┤
│  4. Input Validation                        │
│     - Form validation (frontend)            │
│     - Request validation (backend)          │
├─────────────────────────────────────────────┤
│  5. SQL Injection Protection                │
│     - Prisma parameterized queries          │
│     - ORM abstraction layer                 │
├─────────────────────────────────────────────┤
│  6. XSS Protection                          │
│     - React auto-escaping                   │
│     - Content Security Policy               │
└─────────────────────────────────────────────┘
```

---

## Scalability Considerations

### Horizontal Scaling
- ✅ Vercel serverless functions auto-scale
- ✅ Multiple function instances run in parallel
- ✅ CDN distributes static assets globally

### Database Scaling
- ✅ Vercel Postgres connection pooling
- ✅ Read replicas possible
- ✅ Indexes on frequently queried fields

### Performance Optimization
- ✅ Code splitting (Vite)
- ✅ Lazy loading routes (React Router)
- ✅ Image optimization (Vercel)
- ✅ Caching strategies (browser & CDN)

---

## Monitoring & Observability

```
┌─────────────────────────────────────────────┐
│         MONITORING STACK                    │
├─────────────────────────────────────────────┤
│  • Vercel Analytics                        │
│    - Page views, performance metrics       │
│                                             │
│  • Function Logs                           │
│    - API errors, execution time            │
│                                             │
│  • Browser DevTools                        │
│    - Console logs, network requests        │
│                                             │
│  • Prisma Studio                           │
│    - Database inspection                   │
└─────────────────────────────────────────────┘
```

---

This architecture supports:
- ✅ Rapid development
- ✅ Easy deployment
- ✅ Automatic scaling
- ✅ Type safety
- ✅ Modern UX
- ✅ Production readiness
