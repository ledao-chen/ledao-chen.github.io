# 🚀 Deployment Guide

This guide will help you deploy your portfolio to GitHub Pages.

## Option 1: Quick Deployment to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right and select "New repository"
3. Name it: `ledao-chen.github.io` (this naming is important for GitHub Pages)
4. Make it **Public**
5. Do NOT initialize with README (we already have one)
6. Click "Create repository"

### Step 2: Push Your Code

Open your terminal in the portfolio folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit the files
git commit -m "Initial portfolio deployment"

# Rename branch to main
git branch -M main

# Add your GitHub repository as remote
git remote add origin https://github.com/ledao-chen/ledao-chen.github.io.git

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages (if needed)

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll to "Pages" in the left sidebar
4. Under "Source", select "main" branch
5. Click "Save"

### Step 4: Access Your Live Site

Your portfolio will be live at: `https://ledao-chen.github.io`

It may take 1-2 minutes for the site to go live initially.

---

## Option 2: Deploy to Custom Domain

If you want to use a custom domain (e.g., `ledaochen.com`):

### Step 1: Complete Option 1 First

Follow all steps in Option 1 to get your site on GitHub Pages first.

### Step 2: Create CNAME File

Create a file named `CNAME` (no extension) in your repository with your domain:

```
yourdomain.com
```

### Step 3: Configure DNS

In your domain registrar's DNS settings, add:

**For apex domain (example.com):**
```
Type: A
Host: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153
```

**For www subdomain:**
```
Type: CNAME
Host: www
Value: ledao-chen.github.io
```

### Step 4: Enable HTTPS

1. Go to repository Settings → Pages
2. Check "Enforce HTTPS"
3. Wait for SSL certificate to be issued (can take up to 24 hours)

---

## Making Updates

After your initial deployment, to update your portfolio:

```bash
# Make your changes to the files
# Then:

git add .
git commit -m "Update portfolio"
git push
```

Your changes will be live in 1-2 minutes!

---

## Testing Locally

Before deploying, you can test locally:

### Option A: Simple Way
Just open `index.html` in your browser (double-click the file)

### Option B: Local Server (Recommended)

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Then visit: http://localhost:8000
```

**Using Node.js:**
```bash
# Install http-server globally (one time)
npm install -g http-server

# Run server
http-server

# Then visit: http://localhost:8080
```

**Using VS Code:**
Install "Live Server" extension and right-click on `index.html` → "Open with Live Server"

---

## Troubleshooting

### Site Not Loading

1. Wait 2-3 minutes after pushing (GitHub Pages needs time to build)
2. Check repository Settings → Pages to see if it's enabled
3. Clear your browser cache
4. Try incognito/private browsing mode

### Projects Not Loading

1. Check browser console (F12) for errors
2. Ensure you have public repositories on GitHub
3. GitHub API has rate limits (60 requests/hour without auth)

### Styling Issues

1. Make sure all files (`index.html`, `styles.css`, `script.js`) are in the same directory
2. Check that files are properly committed and pushed
3. Verify file names are exact (case-sensitive)

---

## Performance Tips

1. **Optimize Images**: If you add images, compress them first
2. **Enable Caching**: GitHub Pages automatically handles this
3. **Monitor Loading**: Use Chrome DevTools → Network tab
4. **Test Mobile**: Use responsive design mode in browser DevTools

---

## Security

1. Never commit API keys or sensitive data
2. Use environment variables for any secrets
3. Keep dependencies updated (Font Awesome, etc.)

---

## Analytics (Optional)

To add Google Analytics:

1. Create a Google Analytics account
2. Get your tracking ID
3. Add this before `</head>` in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_TRACKING_ID');
</script>
```

---

## Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Git Documentation](https://git-scm.com/doc)
- Check your browser's console (F12) for JavaScript errors

---

**Your portfolio is now ready to deploy! 🎉**

