# Vercel Deployment Guide for Raise Chloe

This guide will help you deploy the Raise Chloe donation platform to Vercel.

## Prerequisites

1. **GitHub Account** (or GitLab/Bitbucket)
2. **Vercel Account** (sign up at https://vercel.com)
3. **Project pushed to Git repository**

## Step 1: Prepare Your Repository

### 1.1 Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit: Raise Chloe donation platform"
```

### 1.2 Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (e.g., `raise-chloe`)
3. **Don't** initialize with README, .gitignore, or license
4. Copy the repository URL

### 1.3 Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/raise-chloe.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com
   - Sign in or create an account

2. **Import Project**
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Select the `raise-chloe` repository

3. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)

4. **Environment Variables**
   - Click "Environment Variables"
   - Add the following variables:

#### Required Environment Variables:

```env
# Base URL (will be auto-set by Vercel, but you can override)
NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app

# Momo Payment (Optional - for mock mode, leave empty)
MOMO_ENVIRONMENT=test
MOMO_PARTNER_CODE=
MOMO_ACCESS_KEY=
MOMO_SECRET_KEY=
```

**Note**: For mock payment mode (current setup), you can leave Momo credentials empty.

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live at `https://your-project.vercel.app`

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Link to existing project? **No** (first time)
   - Project name: `raise-chloe`
   - Directory: `./`
   - Override settings? **No**

4. **Set Environment Variables**
   ```bash
   vercel env add NEXT_PUBLIC_BASE_URL
   vercel env add MOMO_ENVIRONMENT
   # Add other variables as needed
   ```

5. **Deploy to Production**
   ```bash
   vercel --prod
   ```

## Step 3: Configure Environment Variables

After deployment, configure environment variables in Vercel Dashboard:

1. Go to your project → **Settings** → **Environment Variables**
2. Add the following:

| Variable | Value | Environment |
|----------|-------|-------------|
| `NEXT_PUBLIC_BASE_URL` | `https://your-project.vercel.app` | Production, Preview, Development |
| `MOMO_ENVIRONMENT` | `test` or `production` | Production, Preview, Development |
| `MOMO_PARTNER_CODE` | (Your Momo Partner Code) | Production, Preview, Development |
| `MOMO_ACCESS_KEY` | (Your Momo Access Key) | Production, Preview, Development |
| `MOMO_SECRET_KEY` | (Your Momo Secret Key) | Production, Preview, Development |

**Important**: 
- `NEXT_PUBLIC_BASE_URL` will be automatically set by Vercel
- For mock payment mode, leave Momo credentials empty
- Use different values for Production vs Preview if needed

## Step 4: Update IPN URL (When Using Real Momo)

When you're ready to use real Momo payments:

1. Get your production URL from Vercel
2. Update Momo Developer Portal:
   - IPN URL: `https://your-domain.vercel.app/api/momo/ipn`
   - Redirect URL: `https://your-domain.vercel.app/donate/success`

## Step 5: Custom Domain (Optional)

1. Go to **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_BASE_URL` to your custom domain

## Step 6: Verify Deployment

1. **Check Build Logs**
   - Go to **Deployments** tab
   - Click on latest deployment
   - Check for any build errors

2. **Test Your Site**
   - Visit your Vercel URL
   - Test donation flow
   - Verify mock payment works

3. **Check Environment Variables**
   - Verify all variables are set correctly
   - Check they're available in the right environments

## Troubleshooting

### Build Fails

1. **Check Build Logs**
   - Look for error messages
   - Common issues: missing dependencies, TypeScript errors

2. **Local Build Test**
   ```bash
   npm run build
   ```
   - Fix any errors locally first

3. **Node Version**
   - Vercel uses Node 18.x by default
   - Check `package.json` for engine requirements

### Environment Variables Not Working

1. **Redeploy After Adding Variables**
   - Environment variables require a new deployment
   - Go to **Deployments** → **Redeploy**

2. **Check Variable Names**
   - Ensure exact spelling
   - Case-sensitive

3. **Public vs Private Variables**
   - `NEXT_PUBLIC_*` variables are exposed to browser
   - Other variables are server-only

### Images Not Loading

1. **Check Image Paths**
   - Use `/momo.png` not `./momo.png`
   - Images in `public/` folder are served from root

2. **Next.js Image Optimization**
   - Vercel automatically optimizes images
   - Check if images are in `public/` folder

### API Routes Not Working

1. **Check API Routes**
   - Ensure routes are in `app/api/` folder
   - Check file structure matches Next.js 13+ App Router

2. **Check Server Logs**
   - Go to **Functions** tab in Vercel
   - Check for runtime errors

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] Homepage displays properly
- [ ] Donation page works
- [ ] Mock payment flow works
- [ ] Success page displays
- [ ] All images load
- [ ] Environment variables set
- [ ] Custom domain configured (if applicable)
- [ ] Analytics set up (optional)

## Continuous Deployment

Vercel automatically deploys:
- **Production**: Pushes to `main` branch
- **Preview**: Pull requests and other branches

To disable auto-deployment:
1. Go to **Settings** → **Git**
2. Configure deployment settings

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **Vercel Support**: https://vercel.com/support

## Next Steps

1. ✅ Deploy to Vercel
2. ✅ Test mock payment flow
3. ⏳ Get Momo credentials (when ready)
4. ⏳ Configure real Momo payments
5. ⏳ Set up custom domain
6. ⏳ Add analytics
7. ⏳ Set up monitoring


