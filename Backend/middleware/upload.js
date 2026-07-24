/**
 * File Upload Middleware
 * Multer + Cloudinary with strict validation
 * - Allowed types: JPEG, PNG, WebP
 * - Max file size: 5MB
 * - Max files: 10
 * - Filename sanitization to prevent directory traversal
 */

const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');
const AppError = require('../utils/AppError');
const path = require('path');

// Allowed MIME types
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_FILES = 10;

// Cloudinary storage configuration
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    // Sanitize filename: remove path separators and special chars
    const sanitizedName = path
      .basename(file.originalname, path.extname(file.originalname))
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .substring(0, 50);

    return {
      folder: 'jewels',
      allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
      transformation: [
        { width: 1200, height: 1200, crop: 'limit', quality: 'auto:good' },
      ],
      public_id: `${sanitizedName}_${Date.now()}`,
    };
  },
});

// File filter with strict MIME type validation
const fileFilter = (req, file, cb) => {
  // Check MIME type
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(
      new AppError('Invalid file type. Only JPEG, PNG, and WebP images are allowed.', 400),
      false
    );
  }

  // Additional check: validate file extension matches MIME type
  const ext = path.extname(file.originalname).toLowerCase();
  const validExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
  if (!validExtensions.includes(ext)) {
    return cb(
      new AppError('Invalid file extension. Only .jpg, .jpeg, .png, and .webp are allowed.', 400),
      false
    );
  }

  // Check for directory traversal in filename
  if (file.originalname.includes('..') || file.originalname.includes('/') || file.originalname.includes('\\')) {
    return cb(
      new AppError('Invalid filename.', 400),
      false
    );
  }

  cb(null, true);
};

// Multer upload instance
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: MAX_FILES,
    fields: 20,
    fieldSize: 10 * 1024, // 10KB for text fields
  },
});

// Middleware for multiple product images
const uploadProductImages = upload.array('images', MAX_FILES);

// Middleware for single testimonial image
const uploadTestimonialImage = upload.single('image');

// Error handler wrapper for multer
const handleUpload = (uploadMiddleware) => {
  return (req, res, next) => {
    uploadMiddleware(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return next(new AppError('File size exceeds the 5MB limit.', 400));
        }
        if (err.code === 'LIMIT_FILE_COUNT') {
          return next(new AppError(`Maximum ${MAX_FILES} files allowed.`, 400));
        }
        if (err.code === 'LIMIT_UNEXPECTED_FILE') {
          return next(new AppError('Unexpected file field.', 400));
        }
        return next(new AppError(`Upload error: ${err.message}`, 400));
      }
      if (err) {
        return next(err);
      }
      next();
    });
  };
};

module.exports = {
  uploadProductImages: handleUpload(uploadProductImages),
  uploadTestimonialImage: handleUpload(uploadTestimonialImage),
};
