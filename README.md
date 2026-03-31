# 🛒 ShopFlow Pro - Full-Stack E-Commerce Platform

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-18.x-green)
![MongoDB](https://img.shields.io/badge/MongoDB-5.0-green)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)

A modern, full-featured e-commerce platform built using the MERN stack with secure online payments powered by Razorpay and Stripe. This application provides a seamless shopping experience with real-time product management, cart functionality, and secure checkout.

---

## 📸 Screenshots

### 🏠 Homepage

![Homepage](screenshots/home.png)
*Clean and modern landing page showcasing featured products*

### 🛍️ Product Listing

![Products](screenshots/products.png)
*Browse, search, filter, and sort products easily*

### 📦 Product Details

![Product Details](screenshots/admin-manage-products.png)
*Detailed product view with images, pricing, and description*

### 🛒 Cart Page

![Cart](screenshots/cart.png)
*Manage items, update quantities, and view total price*

### 💳 Checkout & Payment

![Checkout](screenshots/checkout.png)
*Secure checkout with Razorpay and Stripe integration*

### 📊 Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)
*Manage products, orders, and users*

---

## 🚀 Features

* **User Authentication**: Secure login & registration system
* **Product Management**: Add, edit, delete products (Admin)
* **Search & Filters**: Find products quickly with advanced filtering
* **Shopping Cart**: Add/remove items and manage quantities
* **Secure Checkout**: Integrated Razorpay & Stripe payment gateways
* **Order Management**: Track user orders and payment status
* **Responsive Design**: Works across all devices
* **Admin Dashboard**: Manage inventory, users, and orders

---

## 🛍️ E-Commerce Features

### 🧾 Product Features

* Product categories and tags
* Image uploads and previews
* Stock availability tracking
* Pricing and discount support

### 🛒 Cart & Checkout

* Persistent cart using local storage / database
* Real-time price calculation
* Shipping details form
* Multiple payment options

### 💳 Payment Integration

* **Razorpay** for local (India) payments
* **Stripe** for global transactions
* Secure payment verification
* Order confirmation after successful payment

---

## 🔐 Authentication & Security

* JWT-based authentication
* Password hashing with bcrypt
* Protected routes for admin/users
* Secure API endpoints

---

## 🛠️ Tech Stack

### Backend

* **Node.js** - Runtime environment
* **Express.js** - Backend framework
* **MongoDB** - NoSQL database
* **Mongoose** - ODM for MongoDB
* **JWT** - Authentication
* **Razorpay SDK** - Payment gateway
* **Stripe API** - Payment processing

### Frontend

* **Next.js 14** - React framework
* **React** - UI library
* **React Bootstrap / Tailwind CSS** - Styling
* **Axios** - API requests
* **Redux / Context API** - State management

---

## 📂 Project Structure

```
/client        → Next.js frontend
/server        → Express backend
/models        → Mongoose schemas
/routes        → API routes
/controllers   → Business logic
/middleware    → Auth & error handling
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js (v18+)
* MongoDB (local or Atlas)
* Razorpay account
* Stripe account

---

### 🔧 Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/ecommerce-mern
cd ecommerce-mern
```

2. **Setup Backend**

```bash
cd server
npm install
npm run dev
```

3. **Setup Frontend**

```bash
cd client
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret_key

RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret

STRIPE_SECRET_KEY=your_secret
```

---

## 📦 .gitignore

```
node_modules/
.env
.next/
dist/
build/
coverage/
logs/
*.log
.DS_Store
.vscode/
```

---

## 🧪 Future Enhancements

* Wishlist functionality
* Product reviews & ratings
* Coupon & discount system
* Multi-vendor support
* AI-based product recommendations

---

## 📄 License

This project is licensed under the MIT License.

---

## 👩‍💻 Author

Developed by **Varsha Vasudevan**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub and share it!

---
