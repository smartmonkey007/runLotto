# 🤖 AGENTS.md - AI Development Guide

This document provides comprehensive guidelines for AI agents working on the Running Lottery Alerts project.

---

## 📁 Project Structure

```
runLotto/
├── api/                          # Serverless API routes (Vercel Functions)
│   ├── lotteries/
│   │   ├── index.ts             # GET/POST /api/lotteries
│   │   └── next.ts              # GET /api/lotteries/next
│   └── notify.ts                # POST /api/notify
│
├── prisma/                       # Database schema and migrations
│   ├── schema.prisma            # Prisma schema (PostgreSQL)
│   └── seed.ts                  # Database seed script
│
├── src/                          # Frontend React application
│   ├── components/              # Reusable UI components
│   │   ├── Button.tsx           # Styled button component
│   │   ├── FormInput.tsx        # Form input with validation
│   │   ├── Header.tsx           # Navigation header
│   │   ├── NotifyForm.tsx       # Email signup form
│   │   ├── RaceCard.tsx         # Lottery display card
│   │   ├── RaceList.tsx         # Grid with filtering
│   │   └── SubmitForm.tsx       # Lottery submission form
│   │
│   ├── pages/                   # Page components (routes)
│   │   ├── Home.tsx             # Homepage (/)
│   │   ├── Lotteries.tsx        # Browse all (/lotteries)
│   │   ├── Submit.tsx           # Submit page (/submit)
│   │   └── Notify.tsx           # Signup page (/notify)
│   │
│   ├── lib/                     # Utility functions
│   │   ├── api.ts               # API client functions
│   │   └── utils.ts             # Helper utilities
│   │
│   ├── types/                   # TypeScript type definitions
│   │   └── index.ts             # Shared types
│   │
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   ├── index.css                # Global styles + Tailwind
│   └── vite-env.d.ts           # Vite environment types
│
├── documentation/                # All documentation files (except README & AGENTS)
│   ├── ARCHITECTURE.md          # System architecture
│   ├── APPROVAL_SYSTEM.md       # Content moderation guide
│   ├── DEPLOYMENT.md            # Deployment guide
│   ├── QUICKSTART.md            # Quick reference
│   ├── PROJECT_SUMMARY.md       # Project overview
│   ├── START_HERE.md            # Getting started
│   └── START_HERE_LOCAL.md      # Local setup guide
│
├── public/                       # Static assets
│   └── vite.svg                 # Favicon
│
├── Configuration Files
│   ├── package.json             # Dependencies and scripts
│   ├── tsconfig.json            # TypeScript configuration
│   ├── vite.config.ts           # Vite build config
│   ├── tailwind.config.js       # Tailwind CSS theme
│   ├── postcss.config.js        # PostCSS config
│   ├── vercel.json              # Vercel deployment
│   ├── .eslintrc.cjs            # ESLint rules
│   ├── .gitignore               # Git ignore rules
│   ├── .env                     # Environment variables (not in git)
│   └── .env.example             # Environment template
│
├── Scripts
│   ├── server.js                # Local API server
│   ├── setup.sh                 # Automated setup script
│   └── verify.sh                # Project verification
│
└── Root Documentation
    ├── README.md                # Main project documentation
    └── AGENTS.md                # This file (AI guidelines)
```

---

## 🎨 Component Development Rules

### Creating New Components

**1. Component Location**
- All UI components go in `src/components/`
- Page-level components go in `src/pages/`
- Never create components in the root or in other directories

**2. Component File Naming**
- Use PascalCase: `MyComponent.tsx`
- One component per file
- File name matches component name

**3. Component Structure Template**
```tsx
import { useState } from 'react'  // Only if needed
import { OtherComponent } from './OtherComponent'

interface MyComponentProps {
  title: string
  onAction?: () => void
  children?: React.ReactNode
}

export default function MyComponent({ title, onAction, children }: MyComponentProps) {
  return (
    <div className="component-container">
      <h2>{title}</h2>
      {children}
    </div>
  )
}
```

**4. Component Rules**
- ✅ Always export as default
- ✅ Always define TypeScript interfaces for props
- ✅ Use functional components (not class components)
- ✅ Use React hooks (useState, useEffect, etc.)
- ✅ Use Tailwind CSS for styling (no inline styles)
- ✅ Keep components focused and single-purpose
- ✅ Extract reusable logic into custom hooks in `src/lib/`

**5. When to Create a Component**
Create a new component when:
- UI element is reused in multiple places
- Component logic exceeds 100 lines
- Element has complex state or behavior
- Element needs to be tested independently

**6. Component Categories**

**Layout Components** (structural)
- Header, Footer, Sidebar, Layout wrappers
- Go in `src/components/`

**UI Components** (reusable)
- Button, Input, Card, Modal, Dropdown
- Go in `src/components/`

**Form Components** (forms & validation)
- FormInput, SubmitForm, NotifyForm
- Go in `src/components/`

**Page Components** (routes)
- Home, Lotteries, Submit, Notify
- Go in `src/pages/`

**Feature Components** (specific features)
- RaceCard, RaceList
- Go in `src/components/`

---

## 📝 Documentation Rules

### File Organization

**Root Level** (only these two):
- `README.md` - Main project documentation
- `AGENTS.md` - This file (AI development guide)

**Documentation Directory** (`documentation/`):
- ALL other `.md` files must be in `documentation/`
- Never create `.md` files in the root (except README & AGENTS)
- Never create `.md` files in `src/` or other directories

### Creating New Documentation

**When creating new docs:**
```bash
# ✅ Correct
documentation/NEW_GUIDE.md

# ❌ Wrong
NEW_GUIDE.md
src/docs/NEW_GUIDE.md
```

**Documentation Types:**
- **Guides**: Step-by-step instructions (DEPLOYMENT.md, QUICKSTART.md)
- **Reference**: Technical details (ARCHITECTURE.md, API_REFERENCE.md)
- **Overview**: High-level summaries (PROJECT_SUMMARY.md)
- **Setup**: Configuration instructions (START_HERE.md)

---

## 🔧 Technology Stack

### Frontend
- **React 18**: UI framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling
- **React Router v6**: Client-side routing
- **Vite**: Build tool and dev server

### Backend
- **Vercel Functions**: Serverless API
- **Express**: Local development server
- **Prisma ORM**: Database queries
- **PostgreSQL**: Database (Neon)

### Development
- **ESLint**: Code linting
- **Prettier** (optional): Code formatting
- **tsx**: TypeScript execution

---

## 🎯 Coding Standards

### TypeScript
```typescript
// ✅ Always use explicit types
interface User {
  id: string
  name: string
}

function getUser(id: string): User | null {
  // ...
}

// ❌ Avoid any type
function getData(): any {  // Don't do this
  // ...
}
```

### React Patterns
```tsx
// ✅ Functional components with hooks
export default function MyComponent({ data }: Props) {
  const [state, setState] = useState<string>('')
  
  useEffect(() => {
    // Side effects
  }, [dependencies])
  
  return <div>{data}</div>
}

// ❌ Class components (don't use)
class MyComponent extends React.Component {  // Don't do this
  // ...
}
```

### Styling with Tailwind
```tsx
// ✅ Use Tailwind utility classes
<button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
  Click Me
</button>

// ❌ Don't use inline styles
<button style={{ padding: '8px 16px' }}>  // Don't do this
  Click Me
</button>
```

### API Client Pattern
```typescript
// ✅ Use the API client in src/lib/api.ts
import { fetchLotteries } from '@/lib/api'

const data = await fetchLotteries()

// ❌ Don't use fetch directly in components
fetch('/api/lotteries')  // Don't do this in components
```

---

## 📊 Database Guidelines

### Schema Changes
1. Modify `prisma/schema.prisma`
2. Run `npm run db:generate` (generate Prisma client)
3. Run `npm run db:push` (push to database)
4. Update `prisma/seed.ts` if needed

### Adding Models
```prisma
// Follow existing patterns
model NewModel {
  id        String   @id @default(uuid())
  name      String
  createdAt DateTime @default(now()) @map("created_at")
  
  @@map("new_models")  // Use snake_case for table names
}
```

### Querying Data
```typescript
// Use Prisma Client
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const data = await prisma.lottery.findMany({
  where: { type: 'trail' },
  orderBy: { closeDate: 'asc' },
})
```

---

## 🚀 API Route Guidelines

### Creating New Endpoints

**File Location**: `api/[route]/[file].ts`

**Template**:
```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  try {
    if (req.method === 'GET') {
      // Handle GET
      const data = await prisma.model.findMany()
      return res.status(200).json(data)
    }

    if (req.method === 'POST') {
      // Handle POST
      const result = await prisma.model.create({ data: req.body })
      return res.status(201).json(result)
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (error) {
    console.error('API Error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  } finally {
    await prisma.$disconnect()
  }
}
```

---

## 🎨 Design System

### Colors
```javascript
// Defined in tailwind.config.js
primary: '#0ea5e9' (blue)
trail: '#22c55e' (green) - for trail races
road: '#a855f7' (purple) - for road races
```

### Typography
```css
/* Fonts */
font-sans: 'Inter' - Body text
font-display: 'Montserrat' - Headings

/* Sizes */
text-sm: 14px
text-base: 16px
text-lg: 18px
text-xl: 20px
text-2xl: 24px
```

### Spacing
```css
/* Follow Tailwind's spacing scale */
p-4: padding 1rem
m-6: margin 1.5rem
gap-3: gap 0.75rem
```

---

## 🧪 Testing Guidelines

### Manual Testing Checklist
Before committing changes:
- [ ] `npm run build` succeeds
- [ ] No TypeScript errors
- [ ] No ESLint errors
- [ ] All pages load without errors
- [ ] API endpoints return expected data
- [ ] Forms submit successfully
- [ ] Mobile responsive (check at 375px, 768px, 1024px)

### Database Testing
```bash
# Test database operations
npm run db:push    # Verify schema applies
npm run db:seed    # Verify seed works
npm run db:studio  # Visually inspect data
```

---

## 🔒 Security Guidelines

### Environment Variables
- ✅ Store in `.env` file
- ✅ Never commit `.env` to git
- ✅ Use `.env.example` as template
- ✅ Access via `process.env.VAR_NAME`

### API Security
- ✅ Validate all input data
- ✅ Use Prisma (prevents SQL injection)
- ✅ Enable CORS appropriately
- ✅ Use HTTPS in production
- ✅ Sanitize user-submitted content

### Database
- ✅ Use connection pooling (Neon default)
- ✅ Use SSL connections (`sslmode=require`)
- ✅ Never expose raw database credentials
- ✅ Use environment variables for connection strings

### Content Moderation
- ✅ All user-submitted lotteries default to `status: 'pending'`
- ✅ Only `status: 'approved'` lotteries are visible to users
- ✅ Review pending submissions via Prisma Studio (`npm run db:studio`)
- ✅ The `ApprovalStatus` enum: `pending`, `approved`, `rejected`
- ✅ See `documentation/APPROVAL_SYSTEM.md` for full details

---

## 📦 Adding Dependencies

### Before Adding
Ask:
1. Is there an existing solution in the codebase?
2. Is the package actively maintained?
3. Is it lightweight (<100kb)?
4. Does it have TypeScript types?

### Installation
```bash
# Production dependency
npm install package-name

# Dev dependency
npm install --save-dev package-name
```

### Update Documentation
When adding packages, update:
- `README.md` (if user-facing)
- `AGENTS.md` (if affects development)

---

## 🚢 Deployment

### Pre-Deployment Checklist
- [ ] All environment variables documented in `.env.example`
- [ ] `npm run build` succeeds
- [ ] Database migrations tested
- [ ] API endpoints tested
- [ ] No console errors in browser
- [ ] Mobile responsive verified

### Deployment Process
1. Push to GitHub
2. Vercel auto-deploys
3. Verify environment variables in Vercel
4. Run database migrations if needed
5. Test production deployment

---

## 📋 Common Tasks

### Adding a New Page
1. Create component in `src/pages/NewPage.tsx`
2. Add route in `src/App.tsx`
3. Add navigation link in `src/components/Header.tsx`
4. Test navigation

### Adding a New API Endpoint
1. Create file in `api/[name].ts`
2. Add handler function
3. Update `server.js` for local dev
4. Add function to `src/lib/api.ts`
5. Test endpoint

### Adding a New Component
1. Create file in `src/components/NewComponent.tsx`
2. Define TypeScript interface for props
3. Implement component
4. Export as default
5. Import and use in parent component

### Modifying Database Schema
1. Edit `prisma/schema.prisma`
2. Run `npm run db:generate`
3. Run `npm run db:push`
4. Update `prisma/seed.ts` if needed
5. Update TypeScript types in `src/types/index.ts`

---

## 🆘 Troubleshooting

### Build Errors
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install

# Regenerate Prisma
npm run db:generate
```

### Database Errors
```bash
# Reset Prisma client
npm run db:generate

# Check connection
npm run db:push
```

### Type Errors
```bash
# Check TypeScript
npx tsc --noEmit

# Update Vite env types
# Edit src/vite-env.d.ts
```

---

## 📚 Key Files Reference

### Critical Files (Never Delete)
- `src/main.tsx` - App entry point
- `src/App.tsx` - Main app component
- `prisma/schema.prisma` - Database schema
- `package.json` - Dependencies
- `vite.config.ts` - Build configuration
- `.env` - Environment variables (not in git)

### Configuration Files
- `tsconfig.json` - TypeScript settings
- `tailwind.config.js` - Styling theme
- `vercel.json` - Deployment config
- `.eslintrc.cjs` - Linting rules

---

## 🎓 Learning Resources

### Project-Specific
- `README.md` - Project overview and setup
- `documentation/ARCHITECTURE.md` - System design
- `documentation/QUICKSTART.md` - Quick reference

### External Documentation
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Vercel Docs](https://vercel.com/docs)

---

## ✅ Before Every Commit

1. **Build Check**: `npm run build`
2. **Type Check**: Verify no TypeScript errors
3. **Lint Check**: Verify no ESLint errors
4. **Test Locally**: Both frontend and API working
5. **Check Documentation**: Update if needed

---

## 🔄 Version Control

### Git Commit Messages
```bash
# Format: type(scope): description

feat(component): add RaceCard component
fix(api): handle empty lottery results
docs(readme): update setup instructions
style(button): adjust padding and colors
refactor(api): extract database logic
```

### What to Commit
- ✅ Source code
- ✅ Configuration files
- ✅ Documentation
- ✅ `.env.example`

### What NOT to Commit
- ❌ `node_modules/`
- ❌ `dist/`
- ❌ `.env`
- ❌ `*.log`
- ❌ IDE-specific files

---

## 🎯 Project Goals

This project aims to be:
- **User-Friendly**: Intuitive interface for runners
- **Performant**: Fast load times, optimized queries
- **Maintainable**: Clean code, good documentation
- **Scalable**: Can handle growth in users and data
- **Accessible**: Works on all devices and browsers
- **Secure**: Protects user data and prevents attacks

---

## 📊 Current Status

**✅ Complete Features:**
- Browse all race lotteries
- Filter by type (trail/road)
- View featured next lotteries
- Submit new lotteries
- Email signup
- Responsive design
- Neon PostgreSQL database
- Vercel deployment ready

**🚧 Potential Enhancements:**
- User authentication
- Email notifications
- Admin dashboard
- Search functionality
- Calendar export
- Social sharing
- Race reviews

---

## 🤝 Contributing

When working on this project:
1. Read this guide thoroughly
2. Follow all coding standards
3. Update documentation when needed
4. Test your changes locally
5. Keep commits atomic and focused
6. Write clear commit messages

---

**Last Updated**: November 7, 2025  
**Project Version**: 1.0.0  
**Database**: Neon PostgreSQL  
**Deployment**: Vercel
