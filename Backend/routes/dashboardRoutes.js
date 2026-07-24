/**
 * Dashboard Routes
 * Admin-only dashboard, audit logs, and login history
 */

const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// All routes require admin authentication
router.use(auth, admin);

router.get('/dashboard', dashboardController.getDashboardStats);
router.get('/audit-logs', dashboardController.getAuditLogs);
router.get('/login-history', dashboardController.getLoginHistory);

module.exports = router;
