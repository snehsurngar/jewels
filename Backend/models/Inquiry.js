/**
 * Inquiry Model
 * Customer inquiries about products, stored securely
 */

const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [/^[+]?[\d\s\-()]{7,20}$/, 'Please provide a valid phone number'],
    },
    instagramId: {
      type: String,
      trim: true,
      maxlength: [50, 'Instagram ID cannot exceed 50 characters'],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
    },
    productName: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    },
    status: {
      type: String,
      default: 'new',
      enum: {
        values: ['new', 'read', 'responded', 'closed'],
        message: '{VALUE} is not a valid status',
      },
    },
    ipAddress: {
      type: String,
      select: false, // Privacy: don't return by default
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
inquirySchema.index({ status: 1 });
inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ productId: 1 });

const Inquiry = mongoose.model('Inquiry', inquirySchema);

module.exports = Inquiry;
