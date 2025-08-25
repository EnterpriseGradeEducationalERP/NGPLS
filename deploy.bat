@echo off
echo ========================================
echo NextGen Product Labs - Deployment Script
echo ========================================
echo.
echo Dependencies are already pre-installed!
echo.

echo Step 1: Building static site...
call npm run static
if %errorlevel% neq 0 (
    echo Error: Failed to build static site
    pause
    exit /b 1
)

echo.
echo Step 2: Checking build output...
if not exist "out" (
    echo Error: Build output folder 'out' not found
    pause
    exit /b 1
)

echo.
echo ========================================
echo Build completed successfully!
echo ========================================
echo.
echo Next steps:
echo 1. NGPLS_HOSTINGER_DEPLOYMENT.zip is ready for upload
echo 2. Upload the ZIP file to Hostinger public_html and extract it
echo 3. OR upload all contents from 'out' folder directly
echo 4. See HOSTINGER_UPLOAD_INSTRUCTIONS.md for simple steps
echo.
echo No installation required - everything is pre-built!
echo.
pause
