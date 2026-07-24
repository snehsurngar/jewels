/**
 * Auth Controller
 * Handles admin login, 2FA, token refresh, and logout
 * Security: bcrypt, JWT, HttpOnly cookies, login attempt tracking
 */

const jwt = require('jsonwebtoken');
const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
const Admin = require('../models/Admin');
const AppError = require('../utils/AppError');
const { generateAccessToken, generateRefreshToken, setCookies, clearCookies } = require('../utils/tokenUtils');
const { createAuditLog } = require('../middleware/auditLogger');

/**
 * POST /api/auth/login
 * Step 1: Validate credentials → if 2FA enabled, return pending status
 * Step 2: If 2FA not enabled, issue tokens directly
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find admin with password field
    const admin = await Admin.findOne({ email }).select('+password +twoFactorSecret +twoFactorEnabled +refreshTokens');
    if (!admin) {
      return next(new AppError('Invalid credentials.', 401));
    }

    // Check if account is locked
    if (admin.isLocked) {
      await createAuditLog({
        adminId: admin._id,
        action: 'LOGIN_FAILED',
        resource: 'Auth',
        details: 'Account locked due to too many attempts',
        req,
      });
      return next(new AppError('Account is temporarily locked. Please try again later.', 423));
    }

    // Verify password
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      await admin.incrementLoginAttempts();
      await createAuditLog({
        adminId: admin._id,
        action: 'LOGIN_FAILED',
        resource: 'Auth',
        details: 'Invalid password',
        req,
      });
      return next(new AppError('Invalid credentials.', 401));
    }

    // Reset login attempts on successful password
    await admin.resetLoginAttempts();

    // If 2FA is enabled, require verification
    if (admin.twoFactorEnabled) {
      // Generate a temporary token for 2FA verification (short-lived: 5 min)
      const tempToken = jwt.sign(
        { id: admin._id, type: '2fa_pending' },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: '5m' }
      );

      return res.status(200).json({
        status: 'success',
        requires2FA: true,
        tempToken,
        message: 'Please enter your 2FA code.',
      });
    }

    // 2FA not enabled: issue tokens directly
    const accessToken = generateAccessToken(admin._id);
    const refreshToken = generateRefreshToken(admin._id);

    // Store refresh token in DB
    admin.refreshTokens = [refreshToken];
    admin.lastLogin = new Date();
    admin.lastLoginIP = req.ip;
    await admin.save({ validateBeforeSave: false });

    // Set HttpOnly cookies
    setCookies(res, accessToken, refreshToken);

    // Audit log
    await createAuditLog({
      adminId: admin._id,
      action: 'LOGIN',
      resource: 'Auth',
      details: '2FA not enabled — direct login',
      req,
    });

    res.status(200).json({
      status: 'success',
      requires2FA: false,
      needsSetup2FA: true,
      message: 'Login successful. Please set up 2FA for enhanced security.',
      data: {
        token: accessToken,
        admin: {
          id: admin._id,
          email: admin.email,
          role: admin.role,
          twoFactorEnabled: admin.twoFactorEnabled,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/verify-2fa
 * Verify TOTP code and issue tokens
 */
exports.verify2FA = async (req, res, next) => {
  try {
    const { token, tempToken } = req.body;

    if (!tempToken) {
      return next(new AppError('Temporary token is required.', 400));
    }

    // Verify temp token
    let decoded;
    try {
      decoded = jwt.verify(tempToken, process.env.JWT_ACCESS_SECRET);
    } catch {
      return next(new AppError('2FA session expired. Please login again.', 401));
    }

    if (decoded.type !== '2fa_pending') {
      return next(new AppError('Invalid token type.', 401));
    }

    const admin = await Admin.findById(decoded.id).select('+twoFactorSecret +refreshTokens');
    if (!admin) {
      return next(new AppError('Account not found.', 401));
    }

    // Verify TOTP
    const isValid = speakeasy.totp.verify({
      secret: admin.twoFactorSecret,
      encoding: 'base32',
      token,
      window: 1, // Allow 30 seconds tolerance
    });

    if (!isValid) {
      await createAuditLog({
        adminId: admin._id,
        action: 'LOGIN_FAILED',
        resource: 'Auth',
        details: 'Invalid 2FA code',
        req,
      });
      return next(new AppError('Invalid 2FA code.', 401));
    }

    // Issue tokens
    const accessToken = generateAccessToken(admin._id);
    const refreshToken = generateRefreshToken(admin._id);

    admin.refreshTokens = [refreshToken];
    admin.lastLogin = new Date();
    admin.lastLoginIP = req.ip;
    await admin.save({ validateBeforeSave: false });

    setCookies(res, accessToken, refreshToken);

    await createAuditLog({
      adminId: admin._id,
      action: '2FA_VERIFY',
      resource: 'Auth',
      details: 'Successful 2FA verification',
      req,
    });

    res.status(200).json({
      status: 'success',
      message: 'Login successful.',
      data: {
        token: accessToken,
        admin: {
          id: admin._id,
          email: admin.email,
          role: admin.role,
          twoFactorEnabled: admin.twoFactorEnabled,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/setup-2fa
 * Generate TOTP secret and QR code for initial setup
 */
exports.setup2FA = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin._id).select('+twoFactorSecret +twoFactorEnabled');

    if (admin.twoFactorEnabled) {
      return next(new AppError('2FA is already enabled.', 400));
    }

    // Generate secret
    const secret = speakeasy.generateSecret({
      name: `Jewels Admin (${admin.email})`,
      issuer: 'Jewels',
      length: 32,
    });

    // Save secret (not yet enabled)
    admin.twoFactorSecret = secret.base32;
    await admin.save({ validateBeforeSave: false });

    // Generate QR code
    const qrCodeUrl = await QRCode.toDataURL(secret.otpauth_url);

    res.status(200).json({
      status: 'success',
      data: {
        qrCode: qrCodeUrl,
        secret: secret.base32,
        message: 'Scan this QR code with Google Authenticator, then verify with a code.',
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/confirm-2fa
 * Confirm 2FA setup by verifying first code
 */
exports.confirm2FA = async (req, res, next) => {
  try {
    const { token } = req.body;
    const admin = await Admin.findById(req.admin._id).select('+twoFactorSecret');

    if (!admin.twoFactorSecret) {
      return next(new AppError('Please set up 2FA first.', 400));
    }

    const isValid = speakeasy.totp.verify({
      secret: admin.twoFactorSecret,
      encoding: 'base32',
      token,
      window: 1,
    });

    if (!isValid) {
      return next(new AppError('Invalid 2FA code. Please try again.', 400));
    }

    admin.twoFactorEnabled = true;
    await admin.save({ validateBeforeSave: false });

    await createAuditLog({
      adminId: admin._id,
      action: '2FA_SETUP',
      resource: 'Auth',
      details: '2FA enabled successfully',
      req,
    });

    res.status(200).json({
      status: 'success',
      message: '2FA has been enabled successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/refresh-token
 * Issue new access token using refresh token
 */
exports.refreshToken = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return next(new AppError('No refresh token provided.', 401));
    }

    // Verify refresh token
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch {
      clearCookies(res);
      return next(new AppError('Invalid refresh token. Please log in again.', 401));
    }

    if (decoded.type !== 'refresh') {
      clearCookies(res);
      return next(new AppError('Invalid token type.', 401));
    }

    // Find admin and verify refresh token exists in DB
    const admin = await Admin.findById(decoded.id).select('+refreshTokens');
    if (!admin) {
      clearCookies(res);
      return next(new AppError('Account not found.', 401));
    }

    if (!admin.refreshTokens.includes(refreshToken)) {
      // Token reuse detected — clear all refresh tokens (security measure)
      admin.refreshTokens = [];
      await admin.save({ validateBeforeSave: false });
      clearCookies(res);
      return next(new AppError('Token reuse detected. Please log in again.', 401));
    }

    // Issue new tokens (token rotation)
    const newAccessToken = generateAccessToken(admin._id);
    const newRefreshToken = generateRefreshToken(admin._id);

    // Replace old refresh token with new one
    admin.refreshTokens = [newRefreshToken];
    await admin.save({ validateBeforeSave: false });

    setCookies(res, newAccessToken, newRefreshToken);

    res.status(200).json({
      status: 'success',
      message: 'Token refreshed successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/logout
 * Clear cookies and invalidate refresh token
 */
exports.logout = async (req, res, next) => {
  try {
    // Invalidate refresh tokens in DB
    const admin = await Admin.findById(req.admin._id).select('+refreshTokens');
    if (admin) {
      admin.refreshTokens = [];
      await admin.save({ validateBeforeSave: false });

      await createAuditLog({
        adminId: admin._id,
        action: 'LOGOUT',
        resource: 'Auth',
        details: 'Successful logout',
        req,
      });
    }

    // Clear cookies
    clearCookies(res);

    res.status(200).json({
      status: 'success',
      message: 'Logged out successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/check
 * Check if current session is valid
 */
exports.checkAuth = async (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      admin: {
        id: req.admin._id,
        email: req.admin.email,
        role: req.admin.role,
        twoFactorEnabled: req.admin.twoFactorEnabled,
      },
    },
  });
};

/**
 * GET /api/auth/profile
 * Return admin profile (no sensitive data)
 */
exports.getProfile = async (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      admin: {
        id: req.admin._id,
        email: req.admin.email,
        role: req.admin.role,
        twoFactorEnabled: req.admin.twoFactorEnabled,
        lastLogin: req.admin.lastLogin,
        createdAt: req.admin.createdAt,
      },
    },
  });
};
