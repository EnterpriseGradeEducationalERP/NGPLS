# Deployment Checklist for NextGen Product Labs

## ✅ Pre-Deployment Steps (Complete these first)

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Version 18+ required

2. **Open Command Prompt/PowerShell** in your project folder

3. **Run the deployment script**:
   ```bash
   deploy.bat
   ```
   OR manually run:
   ```bash
   npm install
   npm run static
   ```

## 📁 Files to Upload to Hostinger

After running the build script, upload ALL contents from the `out` folder to your Hostinger `public_html` directory.

**Important**: Upload files directly to `public_html`, not in subfolders!

## 🚀 Quick Deployment Steps

### Step 1: Build Your Site
- Double-click `deploy.bat` OR run commands manually
- Wait for build to complete
- Verify `out` folder is created

### Step 2: Access Hostinger hPanel
- Log in to your Hostinger account
- Go to hPanel dashboard
- Click "File Manager"

### Step 3: Navigate to public_html
- In File Manager, go to `public_html` folder
- This is your website's root directory

### Step 4: Upload Files
- Upload ALL contents from the `out` folder
- Include all HTML, CSS, JS, and image files
- Maintain the folder structure

### Step 5: Test Your Site
- Visit your domain
- Test all navigation links
- Check that images load properly

## 🔧 Troubleshooting

**If build fails:**
- Ensure Node.js 18+ is installed
- Check internet connection for npm install
- Verify all files are present

**If site doesn't load:**
- Check that files are in `public_html` (not subfolders)
- Verify all `_next` folder contents are uploaded
- Check browser console for errors

**If assets are missing:**
- Ensure `_next` folder and all contents are uploaded
- Check that `public` folder images are uploaded
- Verify file permissions

## 📞 Need Help?

1. Check `HOSTINGER_DEPLOYMENT_GUIDE.md` for detailed instructions
2. Contact Hostinger support
3. Verify all steps in this checklist are completed

## 🎯 Success Indicators

Your deployment is successful when:
- ✅ Build completes without errors
- ✅ `out` folder is created with all files
- ✅ All files upload to Hostinger successfully
- ✅ Website loads at your domain
- ✅ All navigation and assets work properly
