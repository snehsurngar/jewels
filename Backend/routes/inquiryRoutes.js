/**
 * Inquiry Routes
 * Public submission (rate-limited) + Admin management
 */

const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const { inquiryLimiter } = require('../middleware/rateLimiter');
const { validateInquiry, validateMongoId } = require('../middleware/validation');
const preventDuplicate = require('../middleware/preventDuplicate');

// Public route (rate-limited)
router.post(
  '/',
  inquiryLimiter,
  validateInquiry,
  preventDuplicate,
  inquiryController.submitInquiry
);

// Admin routes (protected)
router.get('/', auth, admin, inquiryController.getAllInquiries);
router.get('/:id', auth, admin, validateMongoId, inquiryController.getInquiry);
router.patch('/:id', auth, admin, validateMongoId, inquiryController.updateInquiryStatus);
router.delete('/:id', auth, admin, validateMongoId, inquiryController.deleteInquiry);

module.exports = router;
