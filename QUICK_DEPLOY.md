# 🚀 Quick Vercel Deployment Guide

## ✅ Your project is ready to deploy!

The build test passed successfully. Here's how to deploy:

## Method 1: Vercel Dashboard (Recommended - No Token Needed)

### Step 1: Push to GitHub
```bash
# Make sure all changes are committed
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Deploy via Vercel Dashboard

1. **Go to Vercel**: https://vercel.com/new
2. **Sign in** with GitHub (or create account)
3. **Import Repository**:
   - Click "Import Git Repository"
   - Select your `raise-chloe` repository
   - Click "Import"

4. **Configure Project** (usually auto-detected):
   - Framework: **Next.js** ✅
   - Root Directory: `./` ✅
   - Build Command: `npm run build` ✅
   - Output Directory: `.next` ✅

5. **Click "Deploy"** 🚀

6. **Wait 2-3 minutes** for build to complete

7. **Your site is live!** Visit the URL Vercel provides

### Step 3: Set Environment Variables (Optional for Mock Mode)

After deployment, go to:
**Project → Settings → Environment Variables**

For **mock payment mode** (current setup), you can skip this step!

If you want to add them anyway:
- `NEXT_PUBLIC_BASE_URL` = (auto-set by Vercel)
- `MOMO_ENVIRONMENT` = `test` (optional)

**Note**: After adding env vars, click "Redeploy" in the Deployments tab.

---

## Method 2: Vercel CLI (If You Prefer CLI)

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login
```bash
vercel login
```
This will open a browser for authentication (no token needed).

### Step 3: Deploy
```bash
# From your project directory
cd /Users/khanhchi/Documents/chloe-chatbot-platform
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (select your account)
- Link to existing project? **No** (first time)
- Project name: `raise-chloe`
- Directory: `./`
- Override settings? **No**

### Step 4: Deploy to Production
```bash
vercel --prod
```

---

## 🎉 That's It!

Your site will be live at: `https://raise-chloe.vercel.app` (or similar)

## 📝 What You Need

**You DON'T need a Vercel token!** 

- **Dashboard method**: Just GitHub account + Vercel account
- **CLI method**: Just run `vercel login` (opens browser)

## 🔧 After Deployment

1. **Test your site**: Visit the Vercel URL
2. **Test donation flow**: Try the mock payment
3. **Check mobile**: Test on phone
4. **Custom domain** (optional): Add in Settings → Domains

## ❓ Need Help?

- **Build errors?** Check the deployment logs in Vercel dashboard
- **Environment variables?** Settings → Environment Variables
- **Custom domain?** Settings → Domains

---

## 🎯 Quick Commands Reference

```bash
# Test build locally
npm run build

# Deploy to Vercel (CLI method)
vercel

# Deploy to production (CLI method)
vercel --prod

# View deployments
vercel ls
```

---

**Ready to deploy?** Just push to GitHub and use the Vercel dashboard! 🚀


