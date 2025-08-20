# 🚀 NextGen Product Labs - Deployment Package

## 📦 What's Included
This deployment package contains everything needed to deploy your Next.js application to Hostinger hPanel.

### Files:
- `.next/` - Built application files
- `package.json` - Dependencies and scripts
- `package-lock.json` - Exact dependency versions
- `next.config.js` - Next.js configuration
- `ecosystem.config.js` - PM2 process manager configuration
- `DEPLOYMENT_GUIDE.md` - Complete deployment instructions

## 🎯 Quick Start
1. Upload all files to your Hostinger `public_html` directory
2. Enable Node.js in hPanel
3. Run `npm install --production`
4. Start with `pm2 start ecosystem.config.js`

## 📖 Full Instructions
See `DEPLOYMENT_GUIDE.md` for detailed step-by-step instructions.

---
**Ready for deployment! 🚀**

