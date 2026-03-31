const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Real Bata Products Data
const bataProducts = [
  // Men's Formal Shoes
  {
    name: "Bata Men's Black Formal Oxford Shoes",
    brand: "Bata",
    category: "formal",
    gender: "men",
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    description: "Classic black oxford formal shoes made from premium leather. Features cushioned insole for all-day comfort and durable rubber sole. Perfect for office wear and formal occasions.",
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400",
    rating: 4.5,
    reviewsCount: 234,
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black", "Brown"],
    inStock: true,
    stockQuantity: 50,
    featured: true
  },
  {
    name: "Bata Men's Brown Derby Shoes",
    brand: "Bata",
    category: "formal",
    gender: "men",
    price: 2099,
    originalPrice: 2799,
    discount: 25,
    description: "Elegant brown derby formal shoes with sleek design. Made with genuine leather and comfortable fit. Ideal for corporate events and special occasions.",
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400",
    rating: 4.4,
    reviewsCount: 189,
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["Brown", "Tan"],
    inStock: true,
    stockQuantity: 45,
    featured: true
  },
  {
    name: "Bata Men's Black Lace-up Boots",
    brand: "Bata",
    category: "boots",
    gender: "men",
    price: 2999,
    originalPrice: 3999,
    discount: 25,
    description: "Stylish black lace-up boots perfect for casual and semi-formal wear. Durable construction with comfortable insole.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400",
    rating: 4.6,
    reviewsCount: 156,
    sizes: ["8", "9", "10", "11"],
    colors: ["Black", "Brown"],
    inStock: true,
    stockQuantity: 30,
    featured: false
  },
  
  // Men's Casual/Sports
  {
    name: "Bata Men's Casual Sneakers",
    brand: "Bata",
    category: "casual",
    gender: "men",
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    description: "Comfortable lace-up sneakers perfect for daily casual wear. Breathable mesh upper with cushioned insole for all-day comfort.",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
    rating: 4.3,
    reviewsCount: 312,
    sizes: ["7", "8", "9", "10"],
    colors: ["White", "Navy", "Grey"],
    inStock: true,
    stockQuantity: 60,
    featured: false
  },
  {
    name: "Bata Men's Sports Running Shoes",
    brand: "Bata",
    category: "sports",
    gender: "men",
    price: 1999,
    originalPrice: 2999,
    discount: 33,
    description: "High-performance running shoes with cushioned sole and breathable mesh upper. Perfect for jogging and workouts.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    rating: 4.5,
    reviewsCount: 278,
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black/Red", "Blue/White", "Grey/Orange"],
    inStock: true,
    stockQuantity: 55,
    featured: true
  },
  
  // Women's Footwear
  {
    name: "Bata Women's Casual Sneakers",
    brand: "Bata",
    category: "casual",
    gender: "women",
    price: 1399,
    originalPrice: 1899,
    discount: 26,
    description: "Stylish and comfortable casual sneakers for women. Lightweight design with cushioned footbed.",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400",
    rating: 4.4,
    reviewsCount: 245,
    sizes: ["5", "6", "7", "8", "9"],
    colors: ["White", "Pink", "Black"],
    inStock: true,
    stockQuantity: 48,
    featured: false
  },
  {
    name: "Bata Women's Formal Heels",
    brand: "Bata",
    category: "formal",
    gender: "women",
    price: 1699,
    originalPrice: 2299,
    discount: 26,
    description: "Elegant formal heels with comfortable fit. Perfect for office wear and special occasions.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400",
    rating: 4.5,
    reviewsCount: 198,
    sizes: ["5", "6", "7", "8"],
    colors: ["Black", "Nude", "Brown"],
    inStock: true,
    stockQuantity: 40,
    featured: true
  },
  {
    name: "Bata Women's Sports Shoes",
    brand: "Bata",
    category: "sports",
    gender: "women",
    price: 1799,
    originalPrice: 2499,
    discount: 28,
    description: "Comfortable sports shoes for women. Lightweight with excellent cushioning for workouts and daily walks.",
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400",
    rating: 4.6,
    reviewsCount: 167,
    sizes: ["5", "6", "7", "8", "9"],
    colors: ["Pink/White", "Black/Pink", "Blue"],
    inStock: true,
    stockQuantity: 52,
    featured: false
  },
  
  // Kids Footwear
  {
    name: "Bata Kids School Shoes",
    brand: "Bata",
    category: "formal",
    gender: "kids",
    price: 899,
    originalPrice: 1299,
    discount: 31,
    description: "Durable and comfortable school shoes for kids. Easy to clean with non-slip sole.",
    image: "https://images.unsplash.com/photo-1518099074172-2e47ee6cfdc0?w=400",
    rating: 4.5,
    reviewsCount: 345,
    sizes: ["10", "11", "12", "13", "1", "2"],
    colors: ["Black", "Brown"],
    inStock: true,
    stockQuantity: 80,
    featured: true
  },
  {
    name: "Bata Kids Sports Shoes",
    brand: "Bata",
    category: "sports",
    gender: "kids",
    price: 1099,
    originalPrice: 1599,
    discount: 31,
    description: "Lightweight sports shoes for active kids. Breathable mesh with cushioned sole.",
    image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400",
    rating: 4.6,
    reviewsCount: 289,
    sizes: ["10", "11", "12", "13", "1", "2", "3"],
    colors: ["Blue/Red", "Pink/White", "Black/Grey"],
    inStock: true,
    stockQuantity: 75,
    featured: false
  },
  {
    name: "Bata Kids Casual Sneakers",
    brand: "Bata",
    category: "casual",
    gender: "kids",
    price: 799,
    originalPrice: 1199,
    discount: 33,
    description: "Colorful and comfortable casual sneakers for kids. Perfect for playtime and everyday wear.",
    image: "https://images.unsplash.com/photo-1465453869711-7e174cd3a70c?w=400",
    rating: 4.4,
    reviewsCount: 412,
    sizes: ["9", "10", "11", "12", "13"],
    colors: ["Red", "Blue", "Pink"],
    inStock: true,
    stockQuantity: 90,
    featured: false
  },
  
  // Sandals & Slippers
  {
    name: "Bata Men's Sandals",
    brand: "Bata",
    category: "sandals",
    gender: "men",
    price: 699,
    originalPrice: 999,
    discount: 30,
    description: "Comfortable casual sandals for men. Perfect for home and outdoor wear.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
    rating: 4.3,
    reviewsCount: 567,
    sizes: ["7", "8", "9", "10"],
    colors: ["Brown", "Black"],
    inStock: true,
    stockQuantity: 100,
    featured: false
  },
  {
    name: "Bata Women's Sandals",
    brand: "Bata",
    category: "sandals",
    gender: "women",
    price: 799,
    originalPrice: 1199,
    discount: 33,
    description: "Stylish and comfortable sandals for women. Perfect for casual outings.",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400",
    rating: 4.4,
    reviewsCount: 489,
    sizes: ["5", "6", "7", "8"],
    colors: ["Brown", "Beige", "Black"],
    inStock: true,
    stockQuantity: 85,
    featured: false
  },
  {
    name: "Bata House Slippers",
    brand: "Bata",
    category: "slippers",
    gender: "unisex",
    price: 399,
    originalPrice: 599,
    discount: 33,
    description: "Comfortable house slippers for everyday use. Soft footbed with durable sole.",
    image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400",
    rating: 4.2,
    reviewsCount: 678,
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["Blue", "Grey", "Brown"],
    inStock: true,
    stockQuantity: 120,
    featured: false
  }
];

// GET all products
router.get('/', async (req, res) => {
  try {
    const { category, gender, search, sort, featured } = req.query;
    let query = {};
    
    if (category && category !== 'all') query.category = category;
    if (gender && gender !== 'all') query.gender = gender;
    if (featured === 'true') query.featured = true;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }
    
    let products = await Product.find(query);
    
    if (sort === 'price_asc') products.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') products.sort((a, b) => b.price - a.price);
    if (sort === 'rating') products.sort((a, b) => b.rating - a.rating);
    
    res.json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// INSERT products (run this once to populate database)
router.post('/insert', async (req, res) => {
  try {
    await Product.deleteMany({});
    const products = await Product.insertMany(bataProducts);
    res.json({ success: true, message: `${products.length} products inserted`, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
