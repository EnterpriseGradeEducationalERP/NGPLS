# Hostinger hPanel Deployment Guide for NextGen Product Labs

## Prerequisites
- Node.js 18+ installed on your local machine
- Access to Hostinger hPanel
- FTP credentials or File Manager access

## Step 1: Build the Static Site

1. Open terminal/command prompt in your project directory
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the static site:
   ```bash
   npm run static
   ```
4. This will create an `out` folder with all static files

## Step 2: Prepare Files for Upload

1. The `out` folder contains all necessary files for deployment
2. You can zip the `out` folder contents for easier upload
3. Ensure these files are included:
   - `index.html` (main page)
   - All CSS files in `_next/static/css/`
   - All JavaScript files in `_next/static/chunks/`
   - All image files in `_next/static/media/`
   - All other HTML files for different routes

## Step 3: Upload to Hostinger

### Option A: Using File Manager (Recommended)
1. Log in to Hostinger hPanel
2. Go to "File Manager"
3. Navigate to `public_html` folder
4. Upload all contents from the `out` folder
5. **Important**: Upload files directly to `public_html`, not in a subfolder

### Option B: Using FTP
1. Use FTP client (FileZilla, WinSCP, etc.)
2. Connect using your Hostinger FTP credentials
3. Navigate to `public_html` folder
4. Upload all contents from the `out` folder

## Step 4: Configure Hostinger

1. In hPanel, go to "Domains" section
2. Ensure your domain points to the correct directory
3. Set up SSL certificate if not already active
4. Configure any necessary redirects

## Step 5: Test Your Site

1. Visit your domain to ensure the site loads
2. Test all navigation links
3. Check that all images and assets load properly
4. Test on different devices and browsers

## Troubleshooting

### Common Issues:
1. **404 Errors**: Ensure all files are uploaded to `public_html`, not in subfolders
2. **Missing Assets**: Check that `_next` folder and all its contents are uploaded
3. **Routing Issues**: Verify that all HTML files are in the correct locations
4. **Performance**: Enable Hostinger's caching and optimization features

### File Structure After Upload:
```
public_html/
├── index.html
├── about/
│   └── index.html
├── blog/
│   └── index.html
├── career-services/
│   └── index.html
├── contact/
│   └── index.html
├── programs/
│   ├── index.html
│   ├── data-science/
│   │   └── index.html
│   ├── product-management/
│   │   └── index.html
│   └── ux-design/
│       └── index.html
├── testimonials/
│   └── index.html
├── trusted-advisors/
│   └── index.html
├── virtual-model-office/
│   └── index.html
├── _next/
│   ├── static/
│   │   ├── css/
│   │   ├── chunks/
│   │   └── media/
│   └── ...
└── public/
    ├── A1.png
    ├── A2.png
    ├── A3.png
    ├── icon.png
    └── logo.png
```

## Performance Optimization

1. Enable Hostinger's CDN
2. Enable Gzip compression
3. Set up browser caching
4. Optimize images before upload
5. Use Hostinger's optimization tools

## Security

1. Keep your Hostinger account secure
2. Regularly update your domain's SSL certificate
3. Monitor for any suspicious activities
4. Use strong passwords for all accounts

## Support

If you encounter issues:
1. Check Hostinger's knowledge base
2. Contact Hostinger support
3. Verify all files are uploaded correctly
4. Check browser console for JavaScript errors

## Notes

- This is a static site, so no server-side processing is required
- All routing is handled client-side by Next.js
- The site will work without any additional server configuration
- Make sure to test thoroughly after deployment
