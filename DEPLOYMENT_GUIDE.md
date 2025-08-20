# 🚀 Hostinger hPanel Deployment Guide

## 📋 Prerequisites
- Hostinger hosting account with Node.js support
- Access to hPanel (Hostinger control panel)
- Domain name configured

## 🗂️ Files to Upload
Upload the following files and folders to your Hostinger hosting:

### Required Files:
- `.next/` folder (contains the built application)
- `package.json` (dependencies)
- `package-lock.json` (exact dependency versions)
- `next.config.js` (Next.js configuration)
- `ecosystem.config.js` (PM2 configuration)

### Optional Files:
- `public/` folder (static assets)
- `README.md` (documentation)

## 📁 Upload Structure
Your hosting directory should look like this:
```
public_html/
├── .next/
├── public/
├── package.json
├── package-lock.json
├── next.config.js
├── ecosystem.config.js
└── README.md
```

## 🔧 Step-by-Step Deployment

### Step 1: Access hPanel
1. Log in to your Hostinger account
2. Go to "Hosting" → Select your hosting plan
3. Click "hPanel" to access the control panel

### Step 2: Enable Node.js
1. In hPanel, find "Node.js" section
2. Click "Enable Node.js"
3. Select Node.js version 18.x or higher
4. Set your domain as the Node.js domain

### Step 3: Upload Files
1. Go to "File Manager" in hPanel
2. Navigate to `public_html` directory
3. Upload all the required files and folders
4. Make sure `.next` folder is uploaded completely

### Step 4: Install Dependencies
1. In hPanel, go to "Terminal" or "SSH Access"
2. Navigate to your domain directory:
   ```bash
   cd public_html
   ```
3. Install dependencies:
   ```bash
   npm install --production
   ```

### Step 5: Start the Application
1. Install PM2 globally (if not available):
   ```bash
   npm install -g pm2
   ```
2. Start your application:
   ```bash
   pm2 start ecosystem.config.js
   ```
3. Save PM2 configuration:
   ```bash
   pm2 save
   pm2 startup
   ```

### Step 6: Configure Domain
1. In hPanel, go to "Domains" section
2. Point your domain to the Node.js application
3. Set the port to 3000 (or your configured port)

## 🌐 Access Your Website
Your website should now be accessible at your domain!

## 🔍 Troubleshooting

### Common Issues:
1. **Port already in use**: Change the port in `ecosystem.config.js`
2. **Dependencies missing**: Run `npm install` again
3. **Permission denied**: Check file permissions (should be 644 for files, 755 for folders)
4. **Application not starting**: Check PM2 logs with `pm2 logs`

### Useful Commands:
```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs nextgen-product-labs

# Restart application
pm2 restart nextgen-product-labs

# Stop application
pm2 stop nextgen-product-labs
```

## 📞 Support
If you encounter issues:
1. Check PM2 logs for error messages
2. Verify all files are uploaded correctly
3. Ensure Node.js is enabled in hPanel
4. Contact Hostinger support if needed

## 🎯 Success Indicators
- ✅ Website loads without errors
- ✅ All pages are accessible
- ✅ Images and assets load properly
- ✅ No console errors in browser
- ✅ PM2 shows application as "online"

---
**Good luck with your deployment! 🚀**

