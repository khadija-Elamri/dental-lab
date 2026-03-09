const express = require('express');
const router = express.Router();

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'Auth router is working!' });
});

// Login route
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  
  res.json({
    success: true,
    message: 'Login successful',
    user: {
      id: 1,
      email,
      name: 'Test User',
      role: 'admin'
    },
    token: 'test-token-123'
  });
});

module.exports = router;