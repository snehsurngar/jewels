/**
 * Auth Routes
 * Admin authentication endpoints with rate limiting
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const { loginLimiter } = require('../middleware/rateLimiter');
const { validateLogin, validate2FA } = require('../middleware/validation');

// Public (rate-limited)
router.post('/login', loginLimiter, validateLogin, authController.login);
router.post('/verify-2fa', loginLimiter, authController.verify2FA);
router.post('/refresh-token', authController.refreshToken);

// Protected (requires auth)
router.post('/logout', auth, authController.logout);
router.get('/check', auth, authController.checkAuth);
router.get('/profile', auth, admin, authController.getProfile);

// 2FA setup (requires auth + admin)
router.post('/setup-2fa', auth, admin, authController.setup2FA);
router.post('/confirm-2fa', auth, admin, validate2FA, authController.confirm2FA);

module.exports = router;
