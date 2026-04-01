const express = require('express');
const cors = require('cors');

const app = express();

// Enable CORS for Flutter app
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// Sample data (same as db.json)
const screensData = [
  {
    id: 'home_screen',
    name: 'Home Screen',
    version: '1.0.0',
    metadata: {
      title: 'Welcome to Server-Driven UI'
    },
    components: [
      {
        id: 'header_container',
        type: 'container',
        properties: {
          padding: 24,
          backgroundColor: '#3498DB',
          borderRadius: 0
        },
        children: [
          {
            id: 'app_title',
            type: 'text',
            properties: {
              text: 'Server-Driven UI',
              fontSize: 28,
              bold: true,
              color: '#FFFFFF',
              textAlign: 'center'
            }
          },
          {
            id: 'subtitle_text',
            type: 'text',
            properties: {
              text: 'Hosted on Vercel 🚀',
              fontSize: 14,
              color: '#ECF0F1',
              textAlign: 'center'
            }
          }
        ]
      },
      {
        id: 'spacer1',
        type: 'spacer',
        properties: {
          flex: 1
        }
      },
      {
        id: 'main_content',
        type: 'container',
        properties: {
          padding: 20,
          backgroundColor: '#FFFFFF',
          borderRadius: 12
        },
        children: [
          {
            id: 'welcome_text',
            type: 'text',
            properties: {
              text: 'Features',
              fontSize: 20,
              bold: true,
              color: '#2C3E50'
            }
          },
          {
            id: 'feature1',
            type: 'text',
            properties: {
              text: '✓ Dynamic UI from JSON',
              fontSize: 14,
              color: '#27AE60'
            }
          },
          {
            id: 'feature2',
            type: 'text',
            properties: {
              text: '✓ Real-time Updates',
              fontSize: 14,
              color: '#27AE60'
            }
          },
          {
            id: 'feature3',
            type: 'text',
            properties: {
              text: '✓ Hosted on Vercel',
              fontSize: 14,
              color: '#27AE60'
            }
          }
        ]
      },
      {
        id: 'spacer2',
        type: 'spacer',
        properties: {
          flex: 1
        }
      },
      {
        id: 'button_container',
        type: 'container',
        properties: {
          padding: 16,
          backgroundColor: '#ECF0F1',
          borderRadius: 8
        },
        children: [
          {
            id: 'cta_button',
            type: 'button',
            properties: {
              label: 'View Details',
              backgroundColor: '#E74C3C'
            },
            action: {
              type: 'navigate',
              payload: {
                screenId: 'details_screen'
              }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'details_screen',
    name: 'Details Screen',
    version: '1.0.0',
    metadata: {
      title: 'Details'
    },
    components: [
      {
        id: 'details_header',
        type: 'text',
        properties: {
          text: 'Server-Driven UI Details',
          fontSize: 24,
          bold: true,
          color: '#2C3E50'
        }
      },
      {
        id: 'section1',
        type: 'container',
        properties: {
          padding: 12,
          margin: 8,
          backgroundColor: '#ECF0F1',
          borderRadius: 8
        },
        children: [
          {
            id: 'section1_title',
            type: 'text',
            properties: {
              text: 'Hosted on Vercel',
              fontSize: 18,
              bold: true,
              color: '#2C3E50'
            }
          },
          {
            id: 'section1_text',
            type: 'text',
            properties: {
              text: 'This backend is now running on Vercel serverless functions. Scale automatically!',
              fontSize: 14,
              color: '#34495E'
            }
          }
        ]
      }
    ]
  }
];

// GET all screens
app.get('/screens', (req, res) => {
  res.json(screensData);
});

// GET single screen by ID
app.get('/screens/:id', (req, res) => {
  const screen = screensData.find(s => s.id === req.params.id);
  if (screen) {
    res.json(screen);
  } else {
    res.status(404).json({ error: 'Screen not found' });
  }
});

// GET screen by name query
app.get('/screens', (req, res) => {
  if (req.query.name) {
    const screen = screensData.find(s => s.name === req.query.name);
    if (screen) {
      return res.json(screen);
    }
    return res.status(404).json({ error: 'Screen not found' });
  }
  res.json(screensData);
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server-Driven UI Backend is running' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Server-Driven UI Backend API',
    endpoints: {
      screens: '/screens',
      screenById: '/screens/:id',
      health: '/health'
    }
  });
});

// Start server (for local testing)
const PORT = process.env.PORT || 3001;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
