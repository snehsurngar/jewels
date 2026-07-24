/**
 * Dashboard Controller
 * Admin-only dashboard stats, audit logs, and login history
 */

const Product = require('../models/Product');
const Inquiry = require('../models/Inquiry');
const Testimonial = require('../models/Testimonial');
const AuditLog = require('../models/AuditLog');
const AppError = require('../utils/AppError');

/**
 * GET /api/admin/dashboard
 * Admin — dashboard statistics
 */
exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProducts,
      featuredProducts,
      totalInquiries,
      newInquiries,
      totalTestimonials,
      recentInquiries,
      categoryStats,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ featured: true }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Testimonial.countDocuments(),
      Inquiry.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('customerName productName status createdAt')
        .lean(),
      Product.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        stats: {
          totalProducts,
          featuredProducts,
          totalInquiries,
          newInquiries,
          totalTestimonials,
        },
        recentInquiries,
        categoryStats,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/audit-logs
 * Admin — paginated audit trail
 */
exports.getAuditLogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 30, action } = req.query;

    const filter = {};
    if (action) filter.action = action;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [logs, total] = await Promise.all([
      AuditLog.find(filter)
        .sort({ timestamp: -1 })
        .skip(skip)
        .limit(limitNum)
        .populate('adminId', 'email')
        .lean(),
      AuditLog.countDocuments(filter),
    ]);

    res.status(200).json({
      status: 'success',
      results: logs.length,
      data: {
        logs,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(total / limitNum),
          totalLogs: total,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/login-history
 * Admin — recent login activity with IP monitoring
 */
exports.getLoginHistory = async (req, res, next) => {
  try {
    const logs = await AuditLog.find({
      action: { $in: ['LOGIN', 'LOGIN_FAILED', 'LOGOUT'] },
    })
      .sort({ timestamp: -1 })
      .limit(50)
      .populate('adminId', 'email')
      .lean();

    // Detect suspicious activity
    const failedLogins = logs.filter((l) => l.action === 'LOGIN_FAILED');
    const uniqueIPs = [...new Set(failedLogins.map((l) => l.ipAddress))];
    const suspiciousActivity = failedLogins.length > 10 || uniqueIPs.length > 5;

    res.status(200).json({
      status: 'success',
      data: {
        loginHistory: logs,
        suspiciousActivity,
        failedLoginCount: failedLogins.length,
        uniqueIPCount: uniqueIPs.length,
      },
    });
  } catch (error) {
    next(error);
  }
};
