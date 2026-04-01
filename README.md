# Server-Driven UI Backend

Node.js/Express backend for the Server-Driven UI Flutter app, deployable to Vercel.

## 📁 Structure

```
vercel_backend/
├── api/
│   └── index.js          # Main Express server with API endpoints
├── package.json          # Node.js dependencies
├── vercel.json           # Vercel deployment configuration
├── .gitignore            # Git ignore rules
├── DEPLOY.md             # Deployment guide (READ THIS FIRST!)
└── README.md             # This file
```

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start server
npm start

# Server runs on http://localhost:3001
# Test: curl http://localhost:3001/screens
```

### For Vercel Deployment

**See [DEPLOY.md](DEPLOY.md)** for complete step-by-step instructions.

**TL;DR:**
1. Push to GitHub
2. Connect to Vercel
3. Deploy (automatic)
4. Update Flutter app baseUrl

## 📡 API Endpoints

### GET /screens
Returns all screens.

```bash
curl https://your-project.vercel.app/screens
```

**Response:**
```json
[
  {
    "id": "home_screen",
    "name": "Home Screen",
    "version": "1.0.0",
    "metadata": {...},
    "components": [...]
  }
]
```

### GET /screens/:id
Get a specific screen by ID.

```bash
curl https://your-project.vercel.app/screens/home_screen
```

### GET /screens?name=value
Get a screen by name query parameter.

```bash
curl 'https://your-project.vercel.app/screens?name=Home%20Screen'
```

### GET /health
Health check endpoint.

```bash
curl https://your-project.vercel.app/health
```

**Response:**
```json
{
  "status": "OK",
  "message": "Server-Driven UI Backend is running"
}
```

### GET /
Root endpoint with information.

```bash
curl https://your-project.vercel.app/
```

## 🔧 Configuration

### Environment Variables

No required environment variables for the basic setup.

For production with database, you might add:
- `DATABASE_URL` - MongoDB or PostgreSQL connection string
- `API_KEY` - Authentication key
- `NODE_ENV` - Set to "production"

Set these in Vercel Dashboard → Settings → Environment Variables.

## 📝 Modifying Data

Edit `api/index.js` and modify the `screensData` array to change what screens are served.

```javascript
const screensData = [
  {
    id: 'your_screen_id',
    name: 'Your Screen Name',
    // ... rest of screen structure
  }
];
```

## 🔗 Flutter Integration

In `lib/core/constants/constants.dart`:

```dart
static const String baseUrl = 'https://your-project.vercel.app';
// Then use: baseUrl + screensEndpoint (which is '/screens')
```

## 📚 Dependencies

- **express**: ^4.18.2 - Web framework
- **cors**: ^2.8.5 - Handle cross-origin requests (needed for Flutter app)

## 🚢 Deployment

Full instructions in [DEPLOY.md](DEPLOY.md).

**Quick version:**
1. Create GitHub repo
2. Push code
3. Connect to Vercel
4. Done! (Vercel auto-deploys on every push)

## 🔒 Security Notes

- ✅ CORS enabled for Flutter app
- ⚠️ No authentication on /screens endpoints (public data)
- For sensitive data, add auth middleware before deploying to production

## 📞 Support

- Vercel Docs: https://vercel.com/docs
- Express.js: https://expressjs.com
- Node.js: https://nodejs.org/en/docs

## 📝 License

MIT
