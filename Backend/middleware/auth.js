/**
 * JWT Authentication Middleware
 * Verifies access token from HttpOnly cookie
 */

const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const AppError = require('../utils/AppError');

const auth = async (req, res, next) => {
  try {
    // Get token from HttpOnly cookie or Authorization header
    const authHeader = req.headers.authorization;
    const token =
      req.cookies.accessToken ||
      (authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null);

    if (!token) {
      return next(new AppError('Authentication required. Please log in.', 401));
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return next(new AppError('Session expired. Please refresh your token.', 401));
      }
      if (err.name === 'JsonWebTokenError') {
        return next(new AppError('Invalid token. Please log in again.', 401));
      }
      return next(new AppError('Authentication failed.', 401));
    }

    // Verify token type
    if (decoded.type !== 'access') {
      return next(new AppError('Invalid token type.', 401));
    }

    // Check if admin still exists
    const admin = await Admin.findById(decoded.id);
    if (!admin) {
      return next(new AppError('Account no longer exists.', 401));
    }

    // Attach admin to request
    req.admin = admin;
    next();
  } catch (error) {
    next(new AppError('Authentication failed.', 401));
  }
};

module.exports = auth;
