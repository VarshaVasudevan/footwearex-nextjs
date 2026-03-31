const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for admin uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'product-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Middleware to check if user is admin
const isAdmin = async (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Admin access required' });
  }
};

// Add product with image upload
router.post('/products', protect, isAdmin, upload.single('image'), async (req, res) => {
  try {
    const {
      name, brand, category, gender, price, originalPrice,
      description, sizes, colors, stockQuantity, featured
    } = req.body;

    // Get image URL if uploaded
    let imageUrl = null;
    if (req.file) {
      imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }

    const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    const product = new Product({
      name,
      brand,
      category,
      gender,
      price: Number(price),
      originalPrice: Number(originalPrice),
      discount,
      description,
      image: imageUrl,
      rating: 4.0,
      reviewsCount: 0,
      sizes: sizes ? sizes.split(',') : [],
      colors: colors ? colors.split(',') : [],
      inStock: true,
      stockQuantity: Number(stockQuantity) || 10,
      featured: featured === 'true',
      createdAt: new Date()
    });

    await product.save();
    res.status(201).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get all products (admin view)
router.get('/products', protect, isAdmin, async (req, res) => {
  try {
    const products = await Product.find().sort('-createdAt');
    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE product
router.put('/products/:id', protect, isAdmin, upload.single('image'), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const {
      name, brand, category, gender, price, originalPrice,
      description, sizes, colors, stockQuantity, featured
    } = req.body;

    // Update fields
    product.name = name || product.name;
    product.brand = brand || product.brand;
    product.category = category || product.category;
    product.gender = gender || product.gender;
    product.price = Number(price) || product.price;
    product.originalPrice = Number(originalPrice) || product.originalPrice;
    product.discount = originalPrice ? Math.round(((price - originalPrice) / originalPrice) * 100) : 0;
    product.description = description || product.description;
    product.sizes = sizes ? sizes.split(',') : product.sizes;
    product.colors = colors ? colors.split(',') : product.colors;
    product.stockQuantity = Number(stockQuantity) || product.stockQuantity;
    product.featured = featured === 'true';

    // Update image if new file uploaded
    if (req.file) {
      // Delete old image if exists
      if (product.image) {
        const oldImagePath = path.join(__dirname, '..', 'uploads', path.basename(product.image));
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      product.image = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }

    await product.save();
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete product
router.delete('/products/:id', protect, isAdmin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product && product.image) {
      const imagePath = path.join(__dirname, '..', 'uploads', path.basename(product.image));
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get dashboard stats
router.get('/stats', protect, isAdmin, async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const menProducts = await Product.countDocuments({ gender: 'men' });
    const womenProducts = await Product.countDocuments({ gender: 'women' });
    const kidsProducts = await Product.countDocuments({ gender: 'kids' });
    const featuredProducts = await Product.countDocuments({ featured: true });
    const lowStock = await Product.countDocuments({ stockQuantity: { $lt: 20 } });

    res.json({
      success: true,
      stats: {
        totalProducts,
        menProducts,
        womenProducts,
        kidsProducts,
        featuredProducts,
        lowStock
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
