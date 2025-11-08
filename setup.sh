#!/bin/bash

echo "🏃 Running Lottery Alerts - Setup Script"
echo "========================================"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠️  Please edit .env with your database credentials"
    echo ""
else
    echo "✅ .env file already exists"
    echo ""
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✅ Dependencies installed successfully"
echo ""

# Generate Prisma Client
echo "🔧 Generating Prisma Client..."
npx prisma generate

if [ $? -ne 0 ]; then
    echo "❌ Failed to generate Prisma Client"
    exit 1
fi

echo ""
echo "✅ Prisma Client generated"
echo ""

# Ask if user wants to set up the database
read -p "Do you want to set up the database now? (y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🗄️  Pushing database schema..."
    npm run db:push
    
    if [ $? -ne 0 ]; then
        echo "❌ Failed to push database schema"
        echo "⚠️  Make sure your database is running and .env is configured correctly"
        exit 1
    fi
    
    echo ""
    echo "✅ Database schema created"
    echo ""
    
    echo "🌱 Seeding database..."
    npm run db:seed
    
    if [ $? -ne 0 ]; then
        echo "❌ Failed to seed database"
        exit 1
    fi
    
    echo ""
    echo "✅ Database seeded successfully"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Edit .env with your database credentials (if not done)"
echo "  2. Run 'npm run db:push' to create database tables"
echo "  3. Run 'npm run db:seed' to add sample data"
echo "  4. Run 'npm run dev:api' in one terminal (API server)"
echo "  5. Run 'npm run dev' in another terminal (Frontend)"
echo ""
echo "Visit http://localhost:3000 to see your app!"
echo ""
