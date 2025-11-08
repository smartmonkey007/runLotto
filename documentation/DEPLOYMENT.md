# 🚀 Deployment Guide

## Deploying to Vercel

### Prerequisites
- Vercel account ([sign up](https://vercel.com/signup))
- Vercel CLI installed: `npm i -g vercel`
- PostgreSQL database (Vercel Postgres recommended)

### Step 1: Set Up Vercel Postgres

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Navigate to **Storage** → **Create Database** → **Postgres**
3. Choose a name and region
4. Once created, copy your connection strings:
   - `POSTGRES_URL`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NON_POOLING`

### Step 2: Configure Environment Variables

In your Vercel project settings:

1. Go to **Settings** → **Environment Variables**
2. Add the following variables:

```
POSTGRES_URL=<your-postgres-url>
POSTGRES_PRISMA_URL=<your-prisma-url>
POSTGRES_URL_NON_POOLING=<your-non-pooling-url>
DATABASE_URL=<your-database-url>
NODE_ENV=production
```

### Step 3: Deploy

#### Option A: Deploy with Vercel CLI

```bash
# Link your project
vercel link

# Pull environment variables (optional)
vercel env pull

# Deploy to production
vercel --prod
```

#### Option B: Deploy with Git

1. Push your code to GitHub/GitLab/Bitbucket
2. Import the repository in Vercel
3. Vercel will automatically:
   - Detect the framework (Vite)
   - Run build commands
   - Deploy your app

### Step 4: Set Up Database

After deploying, set up your database:

```bash
# Pull environment variables locally
vercel env pull .env.local

# Push database schema
npm run db:push

# Seed the database
npm run db:seed
```

Alternatively, you can run these in the Vercel dashboard:
1. Go to **Settings** → **Functions**
2. Use the serverless function logs to debug

### Step 5: Test Your Deployment

Visit your deployed URL and test:
- ✅ Home page loads
- ✅ Lotteries page displays races
- ✅ Submit form works
- ✅ Email signup works

## Troubleshooting

### Build Errors

If you get build errors:
1. Check that all dependencies are in `package.json`
2. Verify TypeScript compiles locally: `npm run build`
3. Check Vercel build logs

### Database Connection Issues

If database won't connect:
1. Verify environment variables are set correctly
2. Check that Prisma client is generated: `npx prisma generate`
3. Ensure your IP is allowed (Vercel Postgres allows all by default)

### API Routes Not Working

If API routes return 404:
1. Check that `vercel.json` is configured correctly
2. Verify API files are in the `/api` directory
3. Check function logs in Vercel dashboard

## Custom Domain

To add a custom domain:
1. Go to **Settings** → **Domains**
2. Add your domain
3. Update DNS records as instructed by Vercel
4. SSL certificate will be provisioned automatically

## Performance Tips

1. **Enable Caching**: Add caching headers to API responses
2. **Use Edge Functions**: Consider moving to Edge Runtime for faster response times
3. **Optimize Images**: Use Vercel's image optimization
4. **Monitor**: Set up Vercel Analytics and Speed Insights

## Continuous Deployment

With Git integration:
- Push to `main` branch → Deploy to production
- Push to other branches → Deploy preview deployments
- Pull requests → Automatic preview deployments

## Backup and Maintenance

1. **Database Backups**: Vercel Postgres includes automatic backups
2. **Monitor Usage**: Check your Vercel usage dashboard
3. **Update Dependencies**: Regularly run `npm update`

---

Need help? Check the [Vercel Documentation](https://vercel.com/docs) or [Prisma Documentation](https://www.prisma.io/docs).
