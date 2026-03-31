const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const { protect } = require('../middleware/auth');
const Order = require('../models/Order');

// Initialize Razorpay only if keys are available
let razorpay = null;
try {
  const Razorpay = require('razorpay');
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });
    console.log('✅ Razorpay initialized');
  } else {
    console.log('⚠️ Razorpay keys not found. UPI payments disabled.');
  }
} catch (error) {
  console.log('⚠️ Razorpay module not installed. Run: npm install razorpay');
}

// Create order and payment
router.post('/create-order', protect, async (req, res) => {
  try {
    if (!razorpay) {
      return res.status(400).json({ 
        success: false, 
        message: 'UPI payments are not configured. Please use COD or contact support.'
      });
    }

    const { amount, currency = 'INR', receipt } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid amount' 
      });
    }

    const options = {
      amount: Math.round(amount * 100), // Amount in paise
      currency: currency,
      receipt: receipt || 'order_' + Date.now(),
      payment_capture: 1
    };

    console.log('Creating Razorpay order:', options);
    
    const order = await razorpay.orders.create(options);
    
    console.log('Razorpay order created:', order.id);
    
    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error) {
    console.error('Razorpay order creation error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Failed to create payment order'
    });
  }
});

// Verify payment
router.post('/verify-payment', protect, async (req, res) => {
  try {
    const { orderId, paymentId, signature, orderData } = req.body;
    
    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing payment verification data' 
      });
    }
    
    // Verify signature
    const body = orderId + '|' + paymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === signature) {
      // Update order status in database
      await Order.findOneAndUpdate(
        { orderId: orderData.orderId },
        {
          paymentStatus: 'completed',
          paymentId: paymentId,
          razorpayOrderId: orderId,
          orderStatus: 'confirmed'
        }
      );
      
      res.json({ success: true, message: 'Payment verified successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Invalid signature' });
    }
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get Razorpay key for frontend
router.get('/get-key', protect, (req, res) => {
  if (process.env.RAZORPAY_KEY_ID) {
    res.json({ key: process.env.RAZORPAY_KEY_ID });
  } else {
    res.json({ key: null, message: 'UPI payments not configured' });
  }
});

module.exports = router;
