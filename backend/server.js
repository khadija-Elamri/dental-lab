const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { sequelize, testConnection } = require('./config/database');

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Dental Lab API is running!',
    database: 'MySQL',
    timestamp: new Date()
  });
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

// Start server
const PORT = process.env.PORT || 5000;

// Test database connection and sync models
testConnection();

// Sync database (create tables if they don't exist)
sequelize.sync({ alter: process.env.NODE_ENV === 'development' })
  .then(() => {
    console.log('✅ Database synced');
    
    // Create default admin user if not exists
    const User = require('./models/User');
    return User.findOrCreate({
      where: { email: 'admin@lab.com' },
      defaults: {
        name: 'Admin',
        email: 'admin@lab.com',
        password: 'admin123',
        role: 'admin',
        phone: '+1234567890',
        isActive: true
      }
    });
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Failed to sync database:', err);
    // Still start server even if database sync fails
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT} (without database sync)`);
    });
  });