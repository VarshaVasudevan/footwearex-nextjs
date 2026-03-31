const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String
});

const User = mongoose.model('User', userSchema);

async function testLogin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const admin = await User.findOne({ email: 'admin@footwearex.com' });
    
    if (!admin) {
      console.log('❌ Admin not found');
      process.exit(1);
    }
    
    // Test password
    const isMatch = await bcrypt.compare('admin123', admin.password);
    
    if (isMatch) {
      console.log('✅ Admin login test successful!');
      console.log('   Email: admin@footwearex.com');
      console.log('   Password: admin123');
      console.log('   Role: admin');
    } else {
      console.log('❌ Password mismatch');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

testLogin();
