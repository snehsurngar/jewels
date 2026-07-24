/**
 * Admin Role Authorization Middleware
 * Ensures authenticated user has admin role
 * Must be used AFTER auth middleware
 */

const AppError = require('../utils/AppError');

const admin = (req, res, next) => {
  if (!req.admin) {
    return next(new AppError('Authentication required.', 401));
  }

  if (req.admin.role !== 'admin') {
    return next(new AppError('Access denied. Admin privileges required.', 403));
  }

  next();
};

module.exports = admin;
