#!/bin/bash

echo "🚀 NextGen Product Labs - Hostinger Deployment Script"
echo "=================================================="

# Check if .next folder exists
if [ ! -d ".next" ]; then
    echo "❌ Error: .next folder not found. Please run 'npm run build' first."
    exit 1
fi

echo "✅ Build folder found"
echo "📦 Preparing deployment package..."

# Create deployment directory
mkdir -p deployment
cp -r .next deployment/
cp package.json deployment/
cp package-lock.json deployment/
cp next.config.js deployment/
cp ecosystem.config.js deployment/
cp -r public deployment/ 2>/dev/null || echo "⚠️  public folder not found (optional)"

echo "📁 Deployment package created in 'deployment/' folder"
echo ""
echo "📋 Next Steps:"
echo "1. Upload the 'deployment/' folder contents to your Hostinger public_html directory"
echo "2. Enable Node.js in hPanel"
echo "3. Run 'npm install --production' in your hosting directory"
echo "4. Start the application with PM2"
echo ""
echo "📖 See DEPLOYMENT_GUIDE.md for detailed instructions"
echo ""
echo "🎯 Files ready for upload:"
ls -la deployment/

echo ""
echo "🚀 Ready for deployment to Hostinger!"

