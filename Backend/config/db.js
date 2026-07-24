/**
 * MongoDB Connection Configuration
 * Connects to MongoDB Atlas with fallback to local MongoDB
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  // Check if default placeholder URI is being used
  const isPlaceholder = !uri || uri.includes('username:password');

  if (!isPlaceholder) {
    try {
      const conn = await mongoose.connect(uri, {
        autoIndex: process.env.NODE_ENV !== 'production',
        serverSelectionTimeoutMS: 5000,
      });

      console.log(`✅ MongoDB Connected (Atlas): ${conn.connection.host}`);
      return conn;
    } catch (error) {
      console.warn(`⚠️ Atlas MongoDB Connection Failed (${error.message}). Trying local MongoDB...`);
    }
  } else {
    console.warn('⚠️ Placeholder MongoDB URI detected in .env. Attempting local MongoDB...');
  }

  // Attempt local MongoDB fallback
  try {
    const localUri = 'mongodb://127.0.0.1:27017/jewels';
    const conn = await mongoose.connect(localUri, {
      autoIndex: process.env.NODE_ENV !== 'production',
      serverSelectionTimeoutMS: 3000,
    });

    console.log(`✅ MongoDB Connected (Local): ${conn.connection.host}`);
    return conn;
  } catch (localError) {
    console.error('❌ MongoDB Connection Failed!');
    console.error('👉 Please update Backend/.env with your real MongoDB Atlas connection string:');
    console.error('   MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/jewels\n');
    return null;
  }
};

module.exports = connectDB;
