#!/bin/bash

echo "🏃 Running Lottery Alerts - Local Development Setup"
echo "=================================================="
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file for local development..."
    cp .env.local.example .env
    echo "✅ .env file created"
else
    echo "ℹ️  .env file already exists"
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Setup database
echo ""
echo "🗄️  Setting up local SQLite database..."
npx prisma db push --skip-generate

# Generate Prisma Client
echo ""
echo "⚙️  Generating Prisma Client..."
npx prisma generate

# Seed database
echo ""
echo "🌱 Seeding database with sample data..."
npm run db:seed

echo ""
echo "✅ Local setup complete!"
echo ""
echo "📋 Next steps:"
echo "   1. Start the API server:  npm run server"
echo "   2. In a new terminal, start the frontend: npm run dev"
echo "   3. Open http://localhost:5173 in your browser"
echo ""
echo "💡 Useful commands:"
echo "   - npm run db:studio    Open Prisma Studio to view/edit data"
echo "   - npm run dev:local    Setup and start server in one command"
echo ""
