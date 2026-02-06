@echo off
echo ========================================
echo NextGen Product Labs - Hostinger Build
echo ========================================
echo.

echo Step 1: Cleaning previous builds...
if exist "out" rmdir /s /q "out"
if exist "HOSTINGER_DEPLOYMENT\out" rmdir /s /q "HOSTINGER_DEPLOYMENT\out"
echo Cleaned!
echo.

echo Step 2: Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: npm install failed!
    pause
    exit /b 1
)
echo Dependencies installed!
echo.

echo Step 3: Building static export...
call npm run static
if errorlevel 1 (
    echo ERROR: Build failed!
    pause
    exit /b 1
)
echo Build completed!
echo.

echo Step 4: Copying files to deployment folder...
if not exist "HOSTINGER_DEPLOYMENT\out" mkdir "HOSTINGER_DEPLOYMENT\out"
xcopy /E /I /Y "out\*" "HOSTINGER_DEPLOYMENT\out\"
echo Files copied!
echo.

echo Step 5: Copying .htaccess file...
copy /Y "public\.htaccess" "HOSTINGER_DEPLOYMENT\out\.htaccess"
echo .htaccess copied!
echo.

echo ========================================
echo Build Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Go to HOSTINGER_DEPLOYMENT\out folder
echo 2. Upload ALL contents to Hostinger public_html
echo 3. Follow DEPLOYMENT_INSTRUCTIONS.md
echo.
pause
