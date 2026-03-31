const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Only run this once - then remove or protect this route
router.post('/setup-admin', async (req, res) => {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@footwearex.com' });
    
    if (existingAdmin) {
      return res.json({ 
        success: false, 
        message: 'Admin already exists. Use existing credentials.' 
      });
    }

    // Create new admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    const admin = new User({
      name: 'Administrator',
      email: 'admin@footwearex.com',
      password: hashedPassword,
      role: 'admin'
    });

    await admin.save();
    
    res.json({
      success: true,
      message: 'Admin user created successfully!',
      credentials: {
        email: 'admin@footwearex.com',
        password: 'admin123'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
