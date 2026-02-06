================================================================================
  NextGen Product Labs - Hostinger Deployment Package
================================================================================

QUICK START GUIDE:
------------------

1. Run BUILD_AND_DEPLOY.bat (Windows) or BUILD_AND_DEPLOY.sh (Mac/Linux)
   This will build the project and prepare all files for deployment.

2. After build completes, go to the "out" folder inside HOSTINGER_DEPLOYMENT

3. Upload ALL contents of the "out" folder to your Hostinger public_html directory
   via hPanel File Manager or FTP.

4. Make sure the .htaccess file is uploaded to the root directory.

5. Visit your website to verify it's working!


IMPORTANT NOTES:
----------------

- Upload the CONTENTS of the "out" folder, not the folder itself
- All files should be directly in public_html (or www) folder
- The .htaccess file must be in the root directory
- Keep file permissions: 644 for files, 755 for folders


FOLDER STRUCTURE:
-----------------

HOSTINGER_DEPLOYMENT/
├── out/                    (Upload ALL contents of this folder)
│   ├── .htaccess          (Must be in root)
│   ├── index.html
│   ├── _next/
│   ├── about/
│   ├── programs/
│   └── ...
├── DEPLOYMENT_INSTRUCTIONS.md  (Detailed instructions)
├── BUILD_AND_DEPLOY.bat   (Windows build script)
├── BUILD_AND_DEPLOY.sh    (Mac/Linux build script)
└── README.txt            (This file)


SUPPORT:
--------

For detailed instructions, see: DEPLOYMENT_INSTRUCTIONS.md
For issues, check browser console and Hostinger error logs.


================================================================================
