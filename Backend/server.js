/**
 * Server Entry Point
 * Connects to MongoDB and starts the Express server
 * Implements graceful shutdown handling
 */

require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
const connectDB = require('./config/db');

const Admin = require('./models/Admin');

const PORT = process.env.PORT || 5000;

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

// Auto-seed admin if missing
const autoSeedAdmin = async () => {
  try {
    const existingAdmin = await Admin.findOne({ role: 'admin' });
    if (!existingAdmin) {
      const email = process.env.ADMIN_EMAIL || 'admin@jewels.com';
      const password = process.env.ADMIN_PASSWORD || 'Admin@Jewels2026!Secure';
      await Admin.create({ email, password, role: 'admin' });
      console.log('✅ Auto-seeded initial Admin account:', email);
    }
  } catch (err) {
    console.error('⚠️ Auto-seed admin failed:', err.message);
  }
};

// Connect to database and start server
connectDB().then(async () => {
  await autoSeedAdmin();
  const server = app.listen(PORT, () => {
    console.log(`\n🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api`);
    console.log(`🔒 Admin portal: /secure-admin-portal-2026\n`);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION! Shutting down...');
    console.error(err.name, err.message);
    server.close(() => {
      process.exit(1);
    });
  });

  // Graceful shutdown
  const gracefulShutdown = (signal) => {
    console.log(`\n${signal} received. Shutting down gracefully...`);
    server.close(async () => {
      console.log('HTTP server closed.');
      try {
        await mongoose.connection.close();
        console.log('MongoDB connection closed.');
        process.exit(0);
      } catch (err) {
        console.error('Error during shutdown:', err);
        process.exit(1);
      }
    });

    // Force shutdown after 10 seconds
    setTimeout(() => {
      console.error('Could not close connections in time, forcefully shutting down');
      process.exit(1);
    }, 10000);
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
});
