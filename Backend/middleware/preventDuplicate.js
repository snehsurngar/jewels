/**
 * Prevent Duplicate Request Middleware
 * Uses idempotency keys to prevent duplicate form submissions
 */

const processedKeys = new Map();
const KEY_EXPIRY = 5 * 60 * 1000; // 5 minutes

// Clean up expired keys periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, timestamp] of processedKeys.entries()) {
    if (now - timestamp > KEY_EXPIRY) {
      processedKeys.delete(key);
    }
  }
}, 60 * 1000); // Clean every minute

const preventDuplicate = (req, res, next) => {
  const idempotencyKey = req.headers['x-idempotency-key'];

  // If no idempotency key provided, allow the request
  if (!idempotencyKey) {
    return next();
  }

  // Validate key format (UUID)
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(idempotencyKey)) {
    return res.status(400).json({
      status: 'fail',
      message: 'Invalid idempotency key format.',
    });
  }

  // Check if this key was already processed
  if (processedKeys.has(idempotencyKey)) {
    return res.status(409).json({
      status: 'fail',
      message: 'Duplicate request detected. This request has already been processed.',
    });
  }

  // Mark key as processed
  processedKeys.set(idempotencyKey, Date.now());
  next();
};

module.exports = preventDuplicate;
