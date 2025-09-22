#!/bin/bash

echo "🎓 Setting up EasyMath - Interactive Children's Math Learning Platform"
echo "======================================================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt "16" ]; then
    echo "❌ Node.js version 16+ required. Current version: $(node -v)"
    echo "   Please update Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create .env file for local development
echo ""
echo "⚙️  Creating environment configuration..."
cat > .env << EOL
# EasyMath - Development Environment
REACT_APP_NAME=EasyMath
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=development

# Demo Configuration
REACT_APP_DEMO_MODE=true
REACT_APP_DEFAULT_LANGUAGE=en

# Mock Payment Configuration
REACT_APP_PAYMENT_DEMO=true
REACT_APP_CURRENCY=MDL
REACT_APP_LESSON_PRICE=50
EOL

echo "✅ Environment configuration created"

# Create a startup script
echo ""
echo "🚀 Creating startup script..."
cat > start-easymath.sh << 'EOL'
#!/bin/bash
echo "🎓 Starting EasyMath Learning Platform..."
echo "======================================="
echo ""
echo "📱 Platform Features:"
echo "   • 10 Interactive Math Lessons"
echo "   • Lesson 1: FREE access"
echo "   • Lessons 2-10: 50 MDL each"
echo "   • Interactive quizzes with feedback"
echo "   • Progress tracking with stars & badges"
echo "   • English & Romanian language support"
echo "   • Child-friendly responsive design"
echo ""
echo "🔐 Demo Login:"
echo "   Email: Any valid email (e.g., demo@easymath.com)"
echo "   Password: Any password (e.g., demo123)"
echo ""
echo "💳 Demo Payment:"
echo "   Use any card details - no real payment processed"
echo ""
echo "🌐 Opening browser at http://localhost:3000"
echo "   Press Ctrl+C to stop the development server"
echo ""

# Start the development server
npm start
EOL

chmod +x start-easymath.sh
echo "✅ Startup script created (start-easymath.sh)"

# Create quick build script
echo ""
echo "📦 Creating build script..."
cat > build-easymath.sh << 'EOL'
#!/bin/bash
echo "🏗️  Building EasyMath for production..."
echo "====================================="

# Clean previous build
if [ -d "build" ]; then
    rm -rf build
    echo "🧹 Cleaned previous build"
fi

# Create production build
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Build completed successfully!"
    echo "📁 Production files are in the 'build' directory"
    echo "🚀 Ready for deployment to any static hosting service"
    echo ""
    echo "Deployment options:"
    echo "   • Netlify: Drag & drop the 'build' folder"
    echo "   • Vercel: Connect GitHub repository"
    echo "   • AWS S3: Upload 'build' contents to S3 bucket"
    echo "   • Traditional hosting: Upload 'build' contents to web server"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
EOL

chmod +x build-easymath.sh
echo "✅ Build script created (build-easymath.sh)"

# Display success message
echo ""
echo "🎉 Setup completed successfully!"
echo "================================"
echo ""
echo "🚀 To start the platform:"
echo "   ./start-easymath.sh"
echo "   OR"
echo "   npm start"
echo ""
echo "🏗️  To build for production:"
echo "   ./build-easymath.sh"
echo "   OR"
echo "   npm run build"
echo ""
echo "📁 Project structure:"
echo "   src/components/     - React components"
echo "   src/data/          - Lesson content & quizzes"
echo "   src/i18n/locales/  - Translation files"
echo "   src/types/         - TypeScript definitions"
echo ""
echo "🌐 Features overview:"
echo "   ✅ 10 interactive math lessons"
echo "   ✅ Video player with controls"
echo "   ✅ Interactive quiz system"
echo "   ✅ Payment integration (demo)"
echo "   ✅ Progress tracking & badges"
echo "   ✅ English & Romanian support"
echo "   ✅ Mobile-responsive design"
echo "   ✅ Child-friendly interface"
echo ""
echo "Happy coding! 🎓✨"