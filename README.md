# 🚀 Deployment Guide for Vercel

## Quick Fix for Vercel Deployment Error

If you're getting a `package.json` parsing error, here are the solutions:

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub** (or GitLab/Bitbucket)
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Ghost Camera Website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Go to [Vercel Dashboard](https://vercel.com)**
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel should auto-detect it as a Vite project

3. **Configure build settings:**
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Deploy!**

### Option 2: Deploy via Vercel CLI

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
   - Set up and deploy? **Yes**
   - Which scope? Select your account
   - Link to existing project? **No**
   - Project name: Choose a name (e.g., `ghost-camera`)
   - Directory: `./` (current directory)
   - Build settings detected? **Yes**

4. **Production deploy**
   ```bash
   vercel --prod
   ```

### Option 3: Fix and Redeploy

If the error persists, try these steps:

1. **Clear cache and reinstall**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Verify package.json is valid**
   ```bash
   cat package.json | python -m json.tool
   ```
   (Should not show any errors)

3. **Build locally first**
   ```bash
   npm run build
   ```

4. **Deploy the dist folder directly**
   - Just drag and drop the `dist` folder to [Vercel's dashboard](https://vercel.com/new)

## Important Notes for Camera Access

⚠️ **HTTPS Required**: The camera API only works on HTTPS. Vercel automatically provides HTTPS, so this won't be an issue after deployment.

⚠️ **Permissions**: Users must explicitly allow camera access when prompted.

⚠️ **Mobile**: Works best on mobile devices with rear cameras.

## Troubleshooting

### Error: "Cannot find module"
- Make sure all dependencies are installed: `npm install`

### Error: "Build failed"
- Check build logs in Vercel dashboard
- Ensure Node.js version is 18 or higher

### Camera not working after deployment
- Make sure you're accessing via HTTPS
- Check browser permissions
- Try a different browser

## Test Your Deployment

After deploying, test these features:
- [ ] Password entry works
- [ ] Camera access prompt appears
- [ ] Ghosts appear on camera feed
- [ ] Clicking ghosts shows their stories
- [ ] Text-to-speech works
- [ ] Talk with Ghost generates sounds

---

**Need help?** The website should deploy successfully with the `vercel.json` configuration file I created.
