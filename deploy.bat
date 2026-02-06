@echo off
echo ========================================
echo NextGen Product Labs - Deployment Script
echo ========================================
echo.
echo This script will:
echo 1. Build your website
echo 2. Create deployment package
echo 3. Prepare for Hostinger upload
echo.
pause

echo.
echo Step 1: Cleaning previous build...
if exist "out" (
    rmdir /s /q "out"
    echo Previous build cleaned.
)

echo.
echo Step 2: Building production site...
echo This may take a minute...
call npm run build
if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo ERROR: Build failed!
    echo ========================================
    echo.
    echo Possible solutions:
    echo 1. Run: npm install
    echo 2. Check if Node.js is installed
    echo 3. Review error messages above
    echo.
    pause
    exit /b 1
)

echo.
echo Step 3: Checking build output...
if not exist "out\index.html" (
    echo.
    echo ========================================
    echo ERROR: Build incomplete!
    echo ========================================
    echo The 'out' folder doesn't contain expected files.
    echo.
    pause
    exit /b 1
)

echo.
echo Step 4: Creating deployment ZIP...
if exist "NGPLS_HOSTINGER_DEPLOYMENT.zip" (
    del "NGPLS_HOSTINGER_DEPLOYMENT.zip"
)
powershell -Command "Compress-Archive -Path 'out\*' -DestinationPath 'NGPLS_HOSTINGER_DEPLOYMENT.zip' -Force"
if %errorlevel% neq 0 (
    echo Warning: Could not create ZIP file automatically.
    echo You can still upload the 'out' folder contents manually.
) else (
    echo ZIP file created successfully!
)

echo.
echo ========================================
echo BUILD COMPLETED SUCCESSFULLY!
echo ========================================
echo.
echo Your deployment package is ready:
echo.
echo FILE: NGPLS_HOSTINGER_DEPLOYMENT.zip
echo SIZE: ~1 MB
echo.
echo ========================================
echo NEXT STEPS:
echo ========================================
echo.
echo 1. Read 'QUICK_START.md' for deployment instructions
echo 2. Upload ZIP to Hostinger public_html
echo 3. Extract the ZIP file
echo 4. Visit your domain - You're live!
echo.
echo OR
echo.
echo Upload all contents from 'out' folder directly to Hostinger
echo.
echo ========================================
echo DOCUMENTATION:
echo ========================================
echo.
echo START_HERE.md - Begin here
echo QUICK_START.md - 5-minute deployment guide
echo HOSTINGER_DEPLOYMENT_COMPLETE.md - Full guide
echo.
echo ========================================
echo.
echo Ready to deploy! Good luck! 🚀
echo.
pause
