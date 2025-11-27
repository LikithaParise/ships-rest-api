# 🚀 Deployment Guide

## Quick Deployment Options

### Option 1: Render.com (Recommended - Free)

**Steps:**

1. **Create Account**
   - Go to https://render.com
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the `ships-rest-api` repo

3. **Configure Service**
   ```
   Name: ships-rest-api
   Environment: Node
   Build Command: npm install
   Start Command: npm start
   ```

4. **Add Environment Variables**
   ```
   PORT=3000
   JWT_SECRET=your-production-secret-key-here
   NODE_ENV=production
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait 2-3 minutes for deployment
   - Your API will be live at: `https://your-app.onrender.com`

---

### Option 2: Railway.app (Easy - Free)

**Steps:**

1. **Create Account**
   - Go to https://railway.app
   - Sign in with GitHub

2. **New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure**
   - Railway auto-detects Node.js
   - Add environment variables:
     ```
     JWT_SECRET=your-secret-key
     NODE_ENV=production
     ```

4. **Deploy**
   - Automatic deployment
   - Get URL from "Settings" → "Domains"

---

### Option 3: Heroku (Classic)

**Prerequisites:**
```bash
# Install Heroku CLI
npm install -g heroku
```

**Steps:**

1. **Login to Heroku**
   ```bash
   heroku login
   ```

2. **Create App**
   ```bash
   heroku create your-ships-api
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set JWT_SECRET=your-secret-key
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **Open App**
   ```bash
   heroku open
   ```

---

### Option 4: Vercel (Serverless)

**Note**: Requires slight modification for serverless

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Add Environment Variables**
   - Go to Vercel dashboard
   - Project Settings → Environment Variables
   - Add `JWT_SECRET`

4. **Configuration File** (create `vercel.json`)
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "server.js"
       }
     ]
   }
   ```

---

## Post-Deployment Steps

### 1. Verify Deployment

Test your deployed API:
```bash
# Replace with your deployed URL
curl https://your-app.onrender.com

# Should return:
{
  "success": true,
  "message": "Ships REST API is running"
}
```

### 2. Update Postman Collection

In Postman, update the `base_url` variable:
```
base_url: https://your-app.onrender.com/api
```

### 3. Test All Endpoints

Run the complete Postman collection against the deployed API.

### 4. Update README

Add deployment section to README.md:
```markdown
## 🌐 Live Deployment

**API URL**: https://your-app.onrender.com

**Endpoints**:
- GET https://your-app.onrender.com/api/ships
- POST https://your-app.onrender.com/api/ships
- etc.

**Test Credentials**:
- Username: admin
- Password: password123
```

---

## Environment Variables Checklist

Make sure these are set in your deployment platform:

- [ ] `PORT` (usually auto-set by platform)
- [ ] `JWT_SECRET` (your secret key)
- [ ] `NODE_ENV=production`

---

## Deployment Troubleshooting

### Issue: "Application Error" on startup

**Solution**:
1. Check logs in deployment platform
2. Verify all dependencies in `package.json`
3. Ensure `start` script is correct
4. Check environment variables are set

### Issue: "Cannot find module"

**Solution**:
```bash
# Make sure all dependencies are in package.json
npm install --save express jsonwebtoken dotenv cors
```

### Issue: API returns 500 errors

**Solution**:
1. Check deployment logs
2. Verify JWT_SECRET is set
3. Test locally first
4. Check CORS configuration

### Issue: Postman tests fail on deployed API

**Solution**:
1. Update `base_url` in Postman
2. Check if API is using HTTPS
3. Verify all routes are accessible
4. Check authentication token

---

## Security Considerations for Production

1. **Change JWT Secret**
   ```env
   JWT_SECRET=use-a-long-random-string-at-least-32-characters
   ```

2. **Enable HTTPS** (usually automatic on platforms)

3. **Add Rate Limiting** (optional)
   ```bash
   npm install express-rate-limit
   ```

4. **Add Helmet for Security Headers**
   ```bash
   npm install helmet
   ```

5. **Set NODE_ENV**
   ```env
   NODE_ENV=production
   ```

---

## Platform Comparison

| Platform | Free Tier | Setup Time | Auto-Deploy | Custom Domain |
|----------|-----------|------------|-------------|---------------|
| Render.com | ✅ Yes | 5 min | ✅ Yes | ✅ Yes |
| Railway.app | ✅ Yes | 3 min | ✅ Yes | ✅ Yes |
| Heroku | ✅ Limited | 5 min | ✅ Yes | ✅ Yes |
| Vercel | ✅ Yes | 3 min | ✅ Yes | ✅ Yes |

**Recommendation**: Use **Render.com** for this project - it's free, easy, and perfect for Node.js APIs.

---

## Optional: Add Deployment Badge to README

```markdown
[![Deployed on Render](https://img.shields.io/badge/Deployed%20on-Render-46E3B7.svg)](https://your-app.onrender.com)
```

---

## Deployment Checklist

Before deploying:
- [ ] All tests passing locally
- [ ] Environment variables documented
- [ ] `.gitignore` configured (no .env in repo)
- [ ] README has setup instructions
- [ ] API tested with Postman locally

After deploying:
- [ ] API accessible at deployment URL
- [ ] Health check endpoint working
- [ ] Postman tests pass on deployed API
- [ ] README updated with deployment URL
- [ ] Submission includes deployment link

---

## 🎉 Bonus Points!

Including a deployed API in your submission shows:
- ✅ Production readiness
- ✅ Understanding of deployment
- ✅ Extra effort and initiative
- ✅ Easier for reviewer to test

---

**Need Help?**
- Render Docs: https://render.com/docs
- Railway Docs: https://docs.railway.app
- Heroku Docs: https://devcenter.heroku.com

Good luck with deployment! 🚀
