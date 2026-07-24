/**
 * Product Model
 * Jewellery product with multiple images stored on Cloudinary
 */

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [150, 'Product name cannot exceed 150 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      enum: {
        values: [
          'Rings',
          'Necklaces',
          'Earrings',
          'Bracelets',
          'Bangles',
          'Pendants',
          'Chains',
          'Anklets',
          'Mangalsutra',
          'Sets',
          'Other',
        ],
        message: '{VALUE} is not a valid category',
      },
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    images: [
      {
        url: {
          type: String,
          required: true,
        },
        publicId: {
          type: String,
          required: true,
        },
      },
    ],
    weight: {
      type: String,
      trim: true,
      maxlength: [50, 'Weight cannot exceed 50 characters'],
    },
    material: {
      type: String,
      required: [true, 'Material is required'],
      trim: true,
      enum: {
        values: ['Gold', 'Silver', 'Platinum', 'Diamond', 'Rose Gold', 'White Gold', 'Other'],
        message: '{VALUE} is not a valid material',
      },
    },
    purity: {
      type: String,
      trim: true,
      maxlength: [20, 'Purity cannot exceed 20 characters'],
    },
    stockStatus: {
      type: String,
      default: 'In Stock',
      enum: {
        values: ['In Stock', 'Out of Stock', 'Made to Order'],
        message: '{VALUE} is not a valid stock status',
      },
    },
    featured: {
      type: Boolean,
      default: false,
    },
    productCode: {
      type: String,
      required: [true, 'Product code is required'],
      unique: true,
      trim: true,
      uppercase: true,
      maxlength: [30, 'Product code cannot exceed 30 characters'],
    },
    collection: {
      type: String,
      trim: true,
      maxlength: [100, 'Collection name cannot exceed 100 characters'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    suppressReservedKeysWarning: true,
  }
);

// Indexes for search and filter performance (productCode has unique: true above)
productSchema.index({ category: 1 });
productSchema.index({ material: 1 });
productSchema.index({ featured: 1 });
productSchema.index({ price: 1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ name: 'text', description: 'text' });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
