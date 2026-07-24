/**
 * Input Validation Middleware
 * express-validator chains for all API endpoints
 */

const { body, param, query, validationResult } = require('express-validator');
const AppError = require('../utils/AppError');

// ============================================
// VALIDATION RESULT HANDLER
// ============================================

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map((err) => err.msg);
    return next(new AppError(messages.join('. '), 400));
  }
  next();
};

// ============================================
// AUTH VALIDATIONS
// ============================================

const validateLogin = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 1, max: 128 }).withMessage('Invalid password'),
  handleValidationErrors,
];

const validate2FA = [
  body('token')
    .trim()
    .notEmpty().withMessage('2FA token is required')
    .isLength({ min: 6, max: 6 }).withMessage('Token must be 6 digits')
    .isNumeric().withMessage('Token must be numeric'),
  handleValidationErrors,
];

// ============================================
// PRODUCT VALIDATIONS
// ============================================

const validateProduct = [
  body('name')
    .trim()
    .notEmpty().withMessage('Product name is required')
    .isLength({ max: 150 }).withMessage('Name cannot exceed 150 characters')
    .escape(),
  body('category')
    .trim()
    .notEmpty().withMessage('Category is required')
    .isIn(['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Bangles', 'Pendants', 'Chains', 'Anklets', 'Mangalsutra', 'Sets', 'Other'])
    .withMessage('Invalid category'),
  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
  body('material')
    .trim()
    .notEmpty().withMessage('Material is required')
    .isIn(['Gold', 'Silver', 'Platinum', 'Diamond', 'Rose Gold', 'White Gold', 'Other'])
    .withMessage('Invalid material'),
  body('weight')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Weight cannot exceed 50 characters'),
  body('purity')
    .optional()
    .trim()
    .isLength({ max: 20 }).withMessage('Purity cannot exceed 20 characters'),
  body('stockStatus')
    .optional()
    .isIn(['In Stock', 'Out of Stock', 'Made to Order'])
    .withMessage('Invalid stock status'),
  body('featured')
    .optional()
    .isBoolean().withMessage('Featured must be a boolean'),
  body('productCode')
    .trim()
    .notEmpty().withMessage('Product code is required')
    .isLength({ max: 30 }).withMessage('Product code cannot exceed 30 characters')
    .matches(/^[A-Za-z0-9-_]+$/).withMessage('Product code can only contain letters, numbers, hyphens, and underscores'),
  body('collection')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Collection name cannot exceed 100 characters'),
  handleValidationErrors,
];

// ============================================
// INQUIRY VALIDATIONS
// ============================================

const validateInquiry = [
  body('customerName')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters')
    .escape(),
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[+]?[\d\s\-()]{7,20}$/).withMessage('Please provide a valid phone number'),
  body('instagramId')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Instagram ID cannot exceed 50 characters')
    .escape(),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 1000 }).withMessage('Message must be between 10 and 1000 characters'),
  body('productName')
    .trim()
    .notEmpty().withMessage('Product name is required')
    .isLength({ max: 200 }).withMessage('Product name cannot exceed 200 characters')
    .escape(),
  body('productId')
    .optional()
    .isMongoId().withMessage('Invalid product ID'),
  handleValidationErrors,
];

// ============================================
// TESTIMONIAL VALIDATIONS
// ============================================

const validateTestimonial = [
  body('customerName')
    .trim()
    .notEmpty().withMessage('Customer name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters')
    .escape(),
  body('rating')
    .notEmpty().withMessage('Rating is required')
    .isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('review')
    .trim()
    .notEmpty().withMessage('Review is required')
    .isLength({ min: 10, max: 1000 }).withMessage('Review must be between 10 and 1000 characters'),
  body('featured')
    .optional()
    .isBoolean().withMessage('Featured must be a boolean'),
  body('approved')
    .optional()
    .isBoolean().withMessage('Approved must be a boolean'),
  handleValidationErrors,
];

// ============================================
// PARAM VALIDATIONS
// ============================================

const validateMongoId = [
  param('id')
    .isMongoId().withMessage('Invalid ID format'),
  handleValidationErrors,
];

// ============================================
// QUERY VALIDATIONS
// ============================================

const validateProductQuery = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  query('sort')
    .optional()
    .isIn(['price_asc', 'price_desc', 'newest', 'oldest', 'name_asc', 'name_desc'])
    .withMessage('Invalid sort option'),
  query('category')
    .optional()
    .isIn(['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Bangles', 'Pendants', 'Chains', 'Anklets', 'Mangalsutra', 'Sets', 'Other'])
    .withMessage('Invalid category'),
  query('material')
    .optional()
    .isIn(['Gold', 'Silver', 'Platinum', 'Diamond', 'Rose Gold', 'White Gold', 'Other'])
    .withMessage('Invalid material'),
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Search query too long')
    .escape(),
  handleValidationErrors,
];

module.exports = {
  validateLogin,
  validate2FA,
  validateProduct,
  validateInquiry,
  validateTestimonial,
  validateMongoId,
  validateProductQuery,
  handleValidationErrors,
};
