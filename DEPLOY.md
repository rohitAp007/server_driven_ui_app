# Deploy Backend to Vercel

This guide shows you how to deploy the Server-Driven UI backend to Vercel in **3 steps**.

---

## 📋 Prerequisites

Before you start, make sure you have:
- ✅ Git installed (download from [git-scm.com](https://git-scm.com))
- ✅ A GitHub account (free at [github.com](https://github.com))
- ✅ A Vercel account (free at [vercel.com](https://vercel.com))

---

## 🚀 Step 1: Create a GitHub Repository

This backend needs to be in a GitHub repo so Vercel can deploy from it.

### Option A: Create New GitHub Repo (Easiest)

1. **Go to [github.com/new](https://github.com/new)**
2. **Name it:** `server-driven-ui-backend` (or any name)
3. **Description:** Server-Driven UI Backend API
4. **Choose:** Public (so you can test), then click "Create repository"
5. **Copy the instructions** under "...or push an existing repository from the command line"

### Option B: Use Existing Repo

If you already have the main project on GitHub, create a sub-directory backend there.

---

## 🔧 Step 2: Upload to GitHub

Open **PowerShell** in the `vercel_backend` folder and run:

```powershell
cd vercel_backend

# Initialize git (if not already done)
git init

# Add files
git add .

# Create first commit
git commit -m "Initial backend setup"

# Add remote (replace with YOUR URL from GitHub)
git remote add origin https://github.com/YOUR_USERNAME/server-driven-ui-backend.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**After this, your code is on GitHub!** ✅

---

## ☁️ Step 3: Deploy to Vercel

### 3a. Connect Vercel to GitHub

1. **Go to [vercel.com/dashboard](https://vercel.com/dashboard)**
2. Click **"New Project"**
3. Click **"Import Git Repository"**
4. **Paste your GitHub repo URL:** `https://github.com/YOUR_USERNAME/server-driven-ui-backend`
5. Click **"Import"**

### 3b. Configure for Deployment

Vercel should auto-detect the settings. Just verify:

```
Framework: Other (Node.js)
Root Directory: ./ (or leave blank)
Build Command: (leave empty)
Build Output Directory: (leave empty)
Environment Variables: (none needed)
```

Click **"Deploy"** and wait 1-2 minutes...

### 3c. Get Your Live URL

Once deployed, you'll see something like:

```
🎉 Deployment successful!
https://server-driven-ui-backend.vercel.app
```

**That's your backend URL!** 🚀

---

## 📝 Update Flutter App

Now update your Flutter app to use the Vercel URL:

### In `lib/core/constants/constants.dart`:

```dart
class AppConstants {
  // OLD: Local development
  // static const String baseUrl = 'http://localhost:3000';

  // NEW: Vercel production
  static const String baseUrl = 'https://server-driven-ui-backend.vercel.app';
}
```

---

## ✅ Test It

### From Browser

Open in your browser:
```
https://server-driven-ui-backend.vercel.app/screens
```

You should see JSON data! ✅

### From Flutter App

1. Update the baseUrl in constants.dart
2. Run: `flutter run`
3. The app will fetch screens from Vercel!

---

## 🔄 Update Content

If you want to change the screens...

### Option 1: Edit and Redeploy

1. Edit `api/index.js` (change screensData)
2. Commit and push to GitHub
   ```powershell
   git add .
   git commit -m "Updated screens"
   git push
   ```
3. Vercel auto-redeploys (1-2 minutes)

### Option 2: Use Database (Advanced)

For real production, use a database like:
- **MongoDB Atlas** (free tier available)
- **Firebase Firestore**
- **Supabase** (PostgreSQL)

See database setup below...

---

## 📚 Troubleshooting

### ❌ "Cannot find module 'express'"

**Solution:** Vercel didn't install dependencies
```powershell
npm install
git add .
git commit -m "Add node_modules"
git push
```

### ❌ "404 Not Found"

**Solution:** Check the URL is correct
```
https://YOUR_PROJECT.vercel.app/screens
```

### ❌ Can't connect from Flutter

**Solution:** Make sure baseUrl is updated and has no trailing slash
```dart
static const String baseUrl = 'https://your-project.vercel.app';
// Not: https://your-project.vercel.app/
```

### ❌ CORS errors

Already handled in `api/index.js` with:
```javascript
app.use(cors({ origin: '*' }));
```

But if still issues, check Vercel logs:
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click your project
3. Click "Deployments"
4. Click latest deployment
5. Scroll down to see logs

---

## 📊 Project Structure

```
vercel_backend/
├── package.json      ← Node.js dependencies
├── vercel.json       ← Vercel configuration
└── api/
    └── index.js      ← Main API server
```

---

## 🎯 What Happens When You Deploy

1. **You push code to GitHub**
2. **Vercel webhook triggers automatically**
3. **Vercel downloads your code**
4. **Runs `npm install`** (installs express, cors)
5. **Deploys to Vercel serverless functions**
6. **You get a live URL** (e.g., `https://your-project.vercel.app`)
7. **App auto-scales** (handles thousands of requests)
8. **Your Flutter app connects** to the live URL

---

## 💡 Pro Tips

### Add Custom Domain
1. In Vercel dashboard, go to Settings → Domains
2. Add your custom domain (e.g., `api.myapp.com`)
3. Update DNS records from your domain provider
4. Flutter app uses your custom domain!

### Monitor Traffic
- Vercel dashboard shows all analytics
- See request count, response times, errors
- View logs of every request

### Environment Variables
If you need secrets (API keys, database passwords):
1. Vercel Dashboard → Settings → Environment Variables
2. Add your variables
3. Access in code: `process.env.SECRET_NAME`

### Add Database
To persist data beyond hardcoded json:

**With MongoDB:**
```javascript
const mongodb = require('mongodb');
const client = new mongodb.MongoClient(process.env.MONGODB_URI);
// Query database instead of screensData array
```

**With Firebase:**
```javascript
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();
// Query Firestore instead
```

---

## 🎓 Learning Resources

- **Vercel Docs:** https://vercel.com/docs
- **Express.js:** https://expressjs.com
- **Node.js:** https://nodejs.org/en/docs
- **CORS:** https://enable-cors.org

---

## ✨ You're Done!

Your backend is now:
- ✅ Hosted on Vercel (globally distributed)
- ✅ Accessible from anywhere (your Flutter app, web, etc.)
- ✅ Auto-scaling (handles traffic spikes)
- ✅ Easy to update (just push to GitHub)

**Next:** Share your Vercel URL with your team! 🚀

```
https://your-project.vercel.app
```
