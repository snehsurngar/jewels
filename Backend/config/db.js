/**
 * MongoDB Connection Configuration
 * Connects to MongoDB Atlas with fallback to local MongoDB in development
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  const isProduction = process.env.NODE_ENV === 'production';

  // Check if default placeholder URI is being used
  const isPlaceholder = !uri || uri.includes('username:password');

  if (!isPlaceholder) {
    try {
      const conn = await mongoose.connect(uri, {
        autoIndex: !isProduction,
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
      });

      console.log(`✅ MongoDB Connected (Atlas): ${conn.connection.host}`);
      return conn;
    } catch (error) {
      console.error(`❌ Atlas MongoDB Connection Error: ${error.message}`);
      if (isProduction) {
        throw new Error(`Atlas MongoDB Connection Failed: ${error.message}`);
      }
      console.warn('⚠️ Falling back to local MongoDB for development...');
    }
  } else {
    if (isProduction) {
      throw new Error('MONGODB_URI environment variable is missing or using placeholder in production.');
    }
    console.warn('⚠️ Placeholder MongoDB URI detected in .env. Attempting local MongoDB...');
  }

  // Attempt local MongoDB fallback (Development only)
  try {
    const localUri = 'mongodb://127.0.0.1:27017/jewels';
    const conn = await mongoose.connect(localUri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 3000,
    });

    console.log(`✅ MongoDB Connected (Local): ${conn.connection.host}`);
    return conn;
  } catch (localError) {
    console.error('❌ Local MongoDB Connection Failed:', localError.message);
    throw new Error('Could not connect to MongoDB Atlas or Local MongoDB.');
  }
};

module.exports = connectDB;
