const express = require('express');
const router = express.Router();

router.get('/status', (req, res) => {
  const hasRazorpay = !!process.env.RAZORPAY_KEY_ID && !!process.env.RAZORPAY_KEY_SECRET;
  
  res.json({
    razorpay_configured: hasRazorpay,
    razorpay_key_id: process.env.RAZORPAY_KEY_ID ? 'Set' : 'Not set',
    razorpay_key_secret: process.env.RAZORPAY_KEY_SECRET ? 'Set' : 'Not set',
    message: hasRazorpay ? 'UPI payments are ready' : 'Please configure Razorpay keys in .env file'
  });
});

module.exports = router;
