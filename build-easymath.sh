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