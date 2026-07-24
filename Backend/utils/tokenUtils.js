/**
 * JWT Token Utilities
 * Generates access/refresh tokens and manages secure cookies
 */

const jwt = require('jsonwebtoken');

/**
 * Generate JWT access token (short-lived)
 */
const generateAccessToken = (adminId) => {
  return jwt.sign(
    { id: adminId, type: 'access' },
    process.env.JWT_ACCESS_SECRET || 'fallback_access_secret_jewels_2026_key_secure',
    { expiresIn: process.env.JWT_ACCESS_EXPIRY || '15m' }
  );
};

/**
 * Generate JWT refresh token (long-lived)
 */
const generateRefreshToken = (adminId) => {
  return jwt.sign(
    { id: adminId, type: 'refresh' },
    process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret_jewels_2026_key_secure',
    { expiresIn: process.env.JWT_REFRESH_EXPIRY || '7d' }
  );
};

/**
 * Set HttpOnly secure cookies for both tokens
 * Supports cross-origin deployment (Vercel frontend + Render backend)
 */
const setCookies = (res, accessToken, refreshToken) => {
  const isProduction = process.env.NODE_ENV === 'production';

  // In production with separate domains (Vercel + Render),
  // we MUST use sameSite: 'none' + secure: true for cross-origin cookies
  const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
  };

  // Access token cookie (15 minutes)
  res.cookie('accessToken', accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000, // 15 minutes
    path: '/',
  });

  // Refresh token cookie (7 days)
  res.cookie('refreshToken', refreshToken, {
    ...cookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/api/auth', // Only sent to auth routes
  });
};

/**
 * Clear authentication cookies
 */
const clearCookies = (res) => {
  const isProduction = process.env.NODE_ENV === 'production';

  const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    maxAge: 0,
  };

  res.cookie('accessToken', '', {
    ...cookieOptions,
    path: '/',
  });

  res.cookie('refreshToken', '', {
    ...cookieOptions,
    path: '/api/auth',
  });
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  setCookies,
  clearCookies,
};
