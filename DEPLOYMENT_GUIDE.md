# Q-Sports React App Deployment Guide

## 404 Error Fix for React Router

If you're getting 404 errors on direct route access (like `/about-us`, `/clubs`, `/bars`, `/events`), this is because your server doesn't know how to handle client-side routing.

## Server-Specific Solutions

### 1. Apache Server (.htaccess)
The `.htaccess` file has been created in the `public/` folder. Make sure it's uploaded to your server root directory.

### 2. Nginx Server
Add this to your nginx configuration:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### 3. Node.js/Express Server
```javascript
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});
```

### 4. IIS Server
The `web.config` file has been created in the `public/` folder.

### 5. Netlify/Vercel
The `_redirects` file has been created in the `public/` folder.

## Steps to Fix 404 Errors

1. **Upload the configuration files** to your server root directory
2. **Restart your web server** (Apache/Nginx)
3. **Clear browser cache** and test the routes

## Testing Routes
After deployment, test these routes:
- `/about-us`
- `/clubs` 
- `/bars`
- `/events`
- `/contact-us`

All should work without 404 errors.

## Common Issues

- **File not found**: Make sure `.htaccess` is in the correct directory
- **Permission denied**: Check file permissions (644 for .htaccess)
- **Server not recognizing**: Restart Apache/Nginx after uploading files

## Contact
If issues persist, check your server logs for specific error messages. 