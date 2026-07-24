/**
 * Audit Log Model
 * Tracks all admin actions for security monitoring
 * Auto-deletes after 90 days via TTL index
 */

const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true,
  },
  action: {
    type: String,
    required: true,
    enum: [
      'LOGIN',
      'LOGIN_FAILED',
      'LOGOUT',
      '2FA_SETUP',
      '2FA_VERIFY',
      'PRODUCT_CREATE',
      'PRODUCT_UPDATE',
      'PRODUCT_DELETE',
      'INQUIRY_READ',
      'INQUIRY_UPDATE',
      'INQUIRY_DELETE',
      'TESTIMONIAL_CREATE',
      'TESTIMONIAL_UPDATE',
      'TESTIMONIAL_DELETE',
    ],
  },
  resource: {
    type: String,
    trim: true,
  },
  resourceId: {
    type: mongoose.Schema.Types.ObjectId,
  },
  details: {
    type: String,
    maxlength: 500,
  },
  ipAddress: {
    type: String,
  },
  userAgent: {
    type: String,
    maxlength: 500,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

// TTL index: automatically delete logs after 90 days
auditLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 });
auditLogSchema.index({ adminId: 1 });
auditLogSchema.index({ action: 1 });

const AuditLog = mongoose.model('AuditLog', auditLogSchema);

module.exports = AuditLog;
