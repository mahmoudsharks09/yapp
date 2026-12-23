const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MONGO_URL is from .env, MONGODB_URI is the name that Vercel gives to an Atlas database
    await mongoose.connect(process.env.MONGO_URL || process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
