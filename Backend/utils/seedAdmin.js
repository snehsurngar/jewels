/**
 * Admin Seed Script
 * Creates the single admin account in the database
 * Run with: npm run seed:admin
 */

require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const connectDB = require('../config/db');

const seedAdmin = async () => {
  try {
    await connectDB();

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('⚠️  Admin account already exists.');
      console.log(`   Email: ${existingAdmin.email}`);
      console.log('   To reset, delete the admin from MongoDB first.');
      process.exit(0);
    }

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      console.error('❌ ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
      process.exit(1);
    }

    // Validate password strength
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{12,}$/;
    if (!passwordRegex.test(password)) {
      console.error('❌ Password must be at least 12 characters with:');
      console.error('   - At least one uppercase letter');
      console.error('   - At least one lowercase letter');
      console.error('   - At least one number');
      console.error('   - At least one special character (@$!%*?&)');
      process.exit(1);
    }

    const admin = await Admin.create({
      email,
      password,
      role: 'admin',
    });

    console.log('✅ Admin account created successfully!');
    console.log(`   Email: ${admin.email}`);
    console.log('   2FA: Not set up yet (will be prompted on first login)');
    console.log('\n🔒 IMPORTANT: Remove ADMIN_PASSWORD from .env after seeding!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
    process.exit(1);
  }
};

seedAdmin();
