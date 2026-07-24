/**
 * Audit Logger Middleware
 * Records admin actions for security monitoring
 */

const AuditLog = require('../models/AuditLog');

/**
 * Create an audit log entry
 * @param {Object} params - Log parameters
 * @param {string} params.adminId - Admin's MongoDB ID
 * @param {string} params.action - Action performed
 * @param {string} params.resource - Resource type
 * @param {string} params.resourceId - Resource ID
 * @param {string} params.details - Additional details
 * @param {Object} params.req - Express request object
 */
const createAuditLog = async ({ adminId, action, resource, resourceId, details, req }) => {
  try {
    await AuditLog.create({
      adminId,
      action,
      resource,
      resourceId,
      details,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent')?.substring(0, 500),
    });
  } catch (error) {
    // Don't fail the request if audit logging fails
    console.error('Audit log error:', error.message);
  }
};

module.exports = { createAuditLog };
