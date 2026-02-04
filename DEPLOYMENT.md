
# Deployment Guide - Webakoof Landing Page

## Step-by-Step Deployment to Vercel

### Prerequisites Checklist
- [ ] Node.js 18+ installed locally
- [ ] Git installed and configured
- [ ] GitHub/GitLab/Bitbucket account
- [ ] Vercel account (free tier works)

---

## Phase 1: Prepare Your Code

### Step 1: Test Build Locally
Before deploying, ensure your project builds successfully:

```bash
# Install dependencies (if not already done)
npm install

# Test production build
npm run build

# Test production server locally
npm start
```

Visit `http://localhost:3000` and verify:
- ✅ All pages load correctly
- ✅ Images display properly
- ✅ Animations work smoothly
- ✅ Form links are functional
- ✅ Mobile responsive design works

**If build fails:** Fix any errors before proceeding.

---

### Step 2: Initialize Git Repository (if not already done)

```bash
# Navigate to project directory
cd "d:\Praavi Demo websites\Webakoof landing page"

# Initialize git (if not already initialized)
git init

# Create .gitignore (if it doesn't exist)
# Make sure it includes: node_modules, .next, .env.local, etc.
```

**Check `.gitignore` includes:**
```
node_modules
.next
.env*.local
.vercel
dist
build
*.log
```

---

### Step 3: Commit Your Code

```bash
# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Webakoof landing page ready for deployment"
```

---

## Phase 2: Push to Git Repository

### Step 4: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Repository name: `webakoof-landing` (or your preferred name)
4. Description: "Webakoof landing page - Valentine's offer"
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **"Create repository"**

---

### Step 5: Connect and Push to GitHub

```bash
# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/webakoof-landing.git

# Rename branch to main (if needed)
git branch -M main

# Push code to GitHub
git push -u origin main
```

**Alternative (if using SSH):**
```bash
git remote add origin git@github.com:YOUR_USERNAME/webakoof-landing.git
git push -u origin main
```

---

## Phase 3: Deploy to Vercel

### Step 6: Sign Up / Login to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
3. **Recommended:** Sign up with GitHub (easiest integration)
   - Click **"Continue with GitHub"**
   - Authorize Vercel to access your repositories

---

### Step 7: Import Project

1. In Vercel dashboard, click **"Add New Project"** or **"Import Project"**
2. You'll see a list of your GitHub repositories
3. Find and select **`webakoof-landing`** (or your repository name)
4. Click **"Import"**

---

### Step 8: Configure Project Settings

Vercel will auto-detect Next.js. Verify these settings:

**Framework Preset:** `Next.js` (auto-detected) ✅

**Root Directory:** `./` (leave as default)

**Build Command:** `npm run build` (auto-detected) ✅

**Output Directory:** `.next` (auto-detected) ✅

**Install Command:** `npm install` (auto-detected) ✅

**Environment Variables:** (None needed for this project currently)

---

### Step 9: Deploy

1. Click **"Deploy"** button
2. Wait 2-3 minutes for build to complete
3. You'll see build logs in real-time
4. Once complete, you'll get a deployment URL like:
   - `https://webakoof-landing.vercel.app`

**🎉 Your site is now live!**

---

## Phase 4: Connect Custom Domain (Optional)

### Step 10: Add Domain in Vercel

1. Go to your project in Vercel dashboard
2. Click **"Settings"** tab
3. Click **"Domains"** in the left sidebar
4. Enter your domain (e.g., `webakoof.com`)
5. Click **"Add"**

---

### Step 11: Configure DNS Records

Vercel will show you DNS configuration instructions. Follow these steps:

**Option A: Root Domain (webakoof.com)**

1. Go to your domain registrar (GoDaddy, Namecheap, etc.)
2. Navigate to DNS Management
3. Add an **A Record**:
   - **Name/Host:** `@` or leave blank
   - **Type:** `A`
   - **Value:** IP address provided by Vercel (e.g., `76.76.21.21`)
   - **TTL:** `3600` (or default)

**Option B: Subdomain (www.webakoof.com)**

1. Add a **CNAME Record**:
   - **Name/Host:** `www`
   - **Type:** `CNAME`
   - **Value:** `cname.vercel-dns.com` (or value provided by Vercel)
   - **TTL:** `3600` (or default)

**Option C: Both Root + www**

Add both A record (for root) and CNAME record (for www) as above.

---

### Step 12: Wait for DNS Propagation

- DNS changes can take **15 minutes to 48 hours** to propagate
- Vercel will automatically issue SSL certificate once DNS is configured
- Check status in Vercel dashboard → Domains

**To check DNS propagation:**
```bash
# Windows PowerShell
nslookup webakoof.com

# Or use online tools:
# - whatsmydns.net
# - dnschecker.org
```

---

## Phase 5: Post-Deployment Verification

### Step 13: Test Your Live Site

Visit your deployment URL and verify:

- [ ] ✅ Homepage loads correctly
- [ ] ✅ All images display
- [ ] ✅ Animations work smoothly
- [ ] ✅ Mobile responsive design
- [ ] ✅ WhatsApp button works
- [ ] ✅ Form link works (`https://www.privyr.com/form/5QdqGzHM#fall-in-love-with-your-website`)
- [ ] ✅ All portfolio images load
- [ ] ✅ Page speed is acceptable

---

### Step 14: Set Up Automatic Deployments

**Automatic deployments are already enabled!** 

Every time you push to your `main` branch:
1. Vercel automatically detects the change
2. Builds your project
3. Deploys the new version
4. Updates your live site

**To deploy updates:**
```bash
git add .
git commit -m "Update: description of changes"
git push origin main
```

---

## Phase 6: Optional Enhancements

### Step 15: Add Environment Variables (if needed later)

If you need environment variables:

1. Go to Vercel Dashboard → Project → Settings → Environment Variables
2. Add variables:
   - **Key:** `NEXT_PUBLIC_SITE_URL`
   - **Value:** `https://yourdomain.com`
   - **Environment:** Production, Preview, Development
3. Redeploy for changes to take effect

---

### Step 16: Enable Analytics (Optional)

1. Go to Vercel Dashboard → Project → Analytics
2. Enable **Vercel Analytics** (free tier available)
3. Get insights on:
   - Page views
   - Performance metrics
   - Core Web Vitals

---

### Step 17: Set Up Preview Deployments

Preview deployments are **automatically enabled** for:
- Pull requests
- Feature branches

**To create a preview:**
```bash
# Create a new branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push branch
git push origin feature/new-feature

# Create pull request on GitHub
# Vercel will automatically create a preview URL
```

---

## Troubleshooting

### Build Fails

**Error: Module not found**
```bash
# Solution: Ensure all dependencies are in package.json
npm install
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

**Error: TypeScript errors**
```bash
# Fix TypeScript errors locally first
npm run build
# Fix any errors shown
```

---

### Domain Not Connecting

**DNS not propagating:**
- Wait 24-48 hours
- Verify DNS records are correct
- Check domain registrar settings
- Use DNS checker tools

**SSL Certificate issues:**
- Vercel automatically issues SSL certificates
- Wait for DNS to fully propagate
- Check domain status in Vercel dashboard

---

### Images Not Loading

**Check:**
- Images are in `/public` folder
- Image paths are correct (e.g., `/portfolio-1.png`)
- File names match exactly (case-sensitive)
- Images are committed to Git

---

## Quick Reference Commands

```bash
# Local development
npm run dev

# Test production build
npm run build
npm start

# Git workflow
git add .
git commit -m "Your message"
git push origin main

# Vercel CLI (alternative deployment method)
npm i -g vercel
vercel login
vercel
vercel --prod  # Deploy to production
```

---

## Support Resources

- **Vercel Documentation:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Deployment:** [nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)
- **Vercel Support:** [vercel.com/support](https://vercel.com/support)

---

## Deployment Checklist Summary

- [ ] ✅ Tested build locally (`npm run build`)
- [ ] ✅ Code committed to Git
- [ ] ✅ Pushed to GitHub/GitLab/Bitbucket
- [ ] ✅ Created Vercel account
- [ ] ✅ Imported project to Vercel
- [ ] ✅ Deployed successfully
- [ ] ✅ Tested live site
- [ ] ✅ Connected custom domain (optional)
- [ ] ✅ Verified DNS configuration (if using custom domain)
- [ ] ✅ SSL certificate active (automatic)

**🎉 Your Webakoof landing page is now live!**
