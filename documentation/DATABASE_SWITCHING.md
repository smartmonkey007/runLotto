# 🔄 Database Schema Switching Guide

## Local Development (SQLite - Current)

The default `schema.prisma` is configured for SQLite for easy local development.

**No setup needed!** Just run:
```bash
npm run db:push
npm run db:seed
```

## Production Deployment (PostgreSQL)

When deploying to Vercel with Vercel Postgres:

### Step 1: Switch to PostgreSQL Schema

```bash
# Backup current schema
cp prisma/schema.prisma prisma/schema.sqlite.prisma

# Use production schema
cp prisma/schema.production.prisma prisma/schema.prisma
```

### Step 2: Update Environment Variables

In your Vercel project settings or `.env.production`:

```bash
DATABASE_URL="postgres://default:xxxxx@xxx-pooler.xxx.xxx.vercel-storage.com:5432/verceldb?sslmode=require"
NODE_ENV="production"
```

### Step 3: Deploy and Push Schema

```bash
# Deploy to Vercel
vercel

# Push schema to production database
npm run db:push

# Seed production database
npm run db:seed
```

## Switching Back to Local Development

```bash
# Restore SQLite schema
cp prisma/schema.sqlite.prisma prisma/schema.prisma

# Or just switch back using git
git checkout prisma/schema.prisma
```

## Key Differences

| Feature | SQLite (Local) | PostgreSQL (Production) |
|---------|----------------|------------------------|
| Enums | ❌ Not supported (uses String) | ✅ Supported (RaceType enum) |
| @db.Text | ❌ Not supported | ✅ Supported for large text |
| Setup | Instant, no config | Requires database URL |
| Performance | Good for dev | Optimized for production |
| Concurrent Users | Limited | Unlimited |

## Pro Tip

You can keep both schemas and switch between them as needed:

```bash
# Local dev
export SCHEMA_PATH="prisma/schema.prisma"

# Production
export SCHEMA_PATH="prisma/schema.production.prisma"
```

Then reference with `--schema` flag:
```bash
npx prisma db push --schema=prisma/schema.production.prisma
```
