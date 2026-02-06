#!/bin/bash

echo "========================================"
echo "NextGen Product Labs - Hostinger Build"
echo "========================================"
echo ""

echo "Step 1: Cleaning previous builds..."
rm -rf out
rm -rf HOSTINGER_DEPLOYMENT/out
echo "Cleaned!"
echo ""

echo "Step 2: Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: npm install failed!"
    exit 1
fi
echo "Dependencies installed!"
echo ""

echo "Step 3: Building static export..."
npm run static
if [ $? -ne 0 ]; then
    echo "ERROR: Build failed!"
    exit 1
fi
echo "Build completed!"
echo ""

echo "Step 4: Copying files to deployment folder..."
mkdir -p HOSTINGER_DEPLOYMENT/out
cp -r out/* HOSTINGER_DEPLOYMENT/out/
echo "Files copied!"
echo ""

echo "Step 5: Copying .htaccess file..."
cp public/.htaccess HOSTINGER_DEPLOYMENT/out/.htaccess
echo ".htaccess copied!"
echo ""

echo "========================================"
echo "Build Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Go to HOSTINGER_DEPLOYMENT/out folder"
echo "2. Upload ALL contents to Hostinger public_html"
echo "3. Follow DEPLOYMENT_INSTRUCTIONS.md"
echo ""
