#!/bin/bash

echo "🔍 Running Lottery Alerts - Project Verification"
echo "================================================"
echo ""

# Check if all required files exist
check_file() {
    if [ -f "$1" ]; then
        echo "✅ $1"
    else
        echo "❌ $1 - MISSING"
        return 1
    fi
}

echo "Checking configuration files..."
check_file "package.json"
check_file "tsconfig.json"
check_file "vite.config.ts"
check_file "tailwind.config.js"
check_file "vercel.json"
check_file ".env.example"
check_file ".gitignore"
check_file ".eslintrc.cjs"

echo ""
echo "Checking source files..."
check_file "src/main.tsx"
check_file "src/App.tsx"
check_file "src/index.css"
check_file "index.html"

echo ""
echo "Checking components..."
check_file "src/components/Header.tsx"
check_file "src/components/Button.tsx"
check_file "src/components/FormInput.tsx"
check_file "src/components/RaceCard.tsx"
check_file "src/components/RaceList.tsx"
check_file "src/components/SubmitForm.tsx"
check_file "src/components/NotifyForm.tsx"

echo ""
echo "Checking pages..."
check_file "src/pages/Home.tsx"
check_file "src/pages/Lotteries.tsx"
check_file "src/pages/Submit.tsx"
check_file "src/pages/Notify.tsx"

echo ""
echo "Checking API routes..."
check_file "api/lotteries/index.ts"
check_file "api/lotteries/next.ts"
check_file "api/notify.ts"

echo ""
echo "Checking database files..."
check_file "prisma/schema.prisma"
check_file "prisma/seed.ts"

echo ""
echo "Checking documentation..."
check_file "README.md"
check_file "QUICKSTART.md"
check_file "DEPLOYMENT.md"
check_file "PROJECT_SUMMARY.md"

echo ""
echo "Checking utilities..."
check_file "src/lib/api.ts"
check_file "src/lib/utils.ts"
check_file "src/types/index.ts"

echo ""
echo "================================================"
echo "Project structure verification complete!"
echo ""

# Count files
total_files=$(find . -type f ! -path "./node_modules/*" ! -path "./.git/*" ! -path "./dist/*" | wc -l)
echo "📊 Total project files: $total_files"

echo ""
echo "Next steps:"
echo "  1. npm install"
echo "  2. Edit .env with your database URL"
echo "  3. npm run db:generate"
echo "  4. npm run db:push"
echo "  5. npm run db:seed"
echo "  6. npm run dev:api (in one terminal)"
echo "  7. npm run dev (in another terminal)"
echo ""
