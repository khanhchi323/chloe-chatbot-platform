# Quick Deployment Checklist

## Before Deploying

- [ ] Test local build: `npm run build`
- [ ] Commit all changes to git
- [ ] Push to GitHub repository
- [ ] Have Vercel account ready

## Deployment Steps

### 1. Push to GitHub (if not done)

```bash
# Add all files
git add .

# Commit changes
git commit -m "Ready for Vercel deployment"

# Push to GitHub (replace with your repo URL)
git push origin main
```

### 2. Deploy to Vercel

**Option A: Via Dashboard (Easiest)**
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Click "Deploy"
4. Done! 🎉

**Option B: Via CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### 3. Set Environment Variables

After first deployment, go to:
**Project Settings → Environment Variables**

Add these (for mock mode, Momo vars can be empty):
- `NEXT_PUBLIC_BASE_URL` = `https://your-project.vercel.app` (auto-set)
- `MOMO_ENVIRONMENT` = `test` (optional)
- `MOMO_PARTNER_CODE` = (leave empty for mock)
- `MOMO_ACCESS_KEY` = (leave empty for mock)
- `MOMO_SECRET_KEY` = (leave empty for mock)

**Important**: After adding env vars, redeploy!

### 4. Test Deployment

- [ ] Visit your Vercel URL
- [ ] Test homepage
- [ ] Test donation page
- [ ] Test mock payment flow
- [ ] Verify images load
- [ ] Check mobile responsiveness

## That's It! 🚀

Your site should now be live on Vercel!


