/**
 * Product Routes
 * Public read + Admin CRUD with image upload
 */

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const { uploadProductImages } = require('../middleware/upload');
const { validateProduct, validateMongoId, validateProductQuery } = require('../middleware/validation');
const preventDuplicate = require('../middleware/preventDuplicate');

// Public routes
router.get('/', validateProductQuery, productController.getAllProducts);
router.get('/featured', productController.getFeaturedProducts);
router.get('/:id', validateMongoId, productController.getProduct);

// Admin routes (protected)
router.post(
  '/',
  auth,
  admin,
  uploadProductImages,
  validateProduct,
  preventDuplicate,
  productController.createProduct
);

router.put(
  '/:id',
  auth,
  admin,
  validateMongoId,
  uploadProductImages,
  productController.updateProduct
);

router.delete(
  '/:id',
  auth,
  admin,
  validateMongoId,
  productController.deleteProduct
);

module.exports = router;
