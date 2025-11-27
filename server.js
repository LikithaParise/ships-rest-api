require('dotenv').config();
const express = require('express');
const cors = require('cors');
const shipRoutes = require('./routes/shipRoutes');
const authRoutes = require('./routes/authRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Ships REST API is running',
    version: '1.0.0',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login',
        getMe: 'GET /api/auth/me (protected)'
      },
      ships: {
        getAll: 'GET /api/ships',
        getById: 'GET /api/ships/:id',
        create: 'POST /api/ships (protected)',
        update: 'PUT /api/ships/:id (protected)',
        delete: 'DELETE /api/ships/:id (protected)'
      }
    },
    credentials: {
      username: 'admin',
      password: 'password123'
    }
  });
});

// API Routes
app.use('/api', authRoutes);
app.use('/api', shipRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware (must be last)
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log(`🚢 Ships REST API Server`);
  console.log('='.repeat(50));
  console.log(`📡 Server running on port ${PORT}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API URL: http://localhost:${PORT}`);
  console.log(`📚 Documentation: http://localhost:${PORT}`);
  console.log('='.repeat(50));
  console.log('📋 Available Endpoints:');
  console.log('   POST   /api/auth/login');
  console.log('   GET    /api/auth/me (protected)');
  console.log('   GET    /api/ships');
  console.log('   GET    /api/ships/:id');
  console.log('   POST   /api/ships (protected)');
  console.log('   PUT    /api/ships/:id (protected)');
  console.log('   DELETE /api/ships/:id (protected)');
  console.log('='.repeat(50));
  console.log('🔐 Test Credentials:');
  console.log('   Username: admin');
  console.log('   Password: password123');
  console.log('='.repeat(50));
});

module.exports = app;
