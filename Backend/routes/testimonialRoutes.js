/**
 * Testimonial Routes
 * Public: approved testimonials
 * Admin: full CRUD with image upload
 */

const express = require('express');
const router = express.Router();
const testimonialController = require('../controllers/testimonialController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const { uploadTestimonialImage } = require('../middleware/upload');
const { validateTestimonial, validateMongoId } = require('../middleware/validation');

// Public route
router.get('/', testimonialController.getApprovedTestimonials);

// Admin routes (protected)
router.get('/all', auth, admin, testimonialController.getAllTestimonials);

router.post(
  '/',
  auth,
  admin,
  uploadTestimonialImage,
  validateTestimonial,
  testimonialController.createTestimonial
);

router.put(
  '/:id',
  auth,
  admin,
  validateMongoId,
  uploadTestimonialImage,
  testimonialController.updateTestimonial
);

router.delete(
  '/:id',
  auth,
  admin,
  validateMongoId,
  testimonialController.deleteTestimonial
);

module.exports = router;
