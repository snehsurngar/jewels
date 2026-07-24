/**
 * Testimonial Controller
 * Public: view approved testimonials
 * Admin: CRUD with image upload
 */

const Testimonial = require('../models/Testimonial');
const cloudinary = require('../config/cloudinary');
const AppError = require('../utils/AppError');
const { createAuditLog } = require('../middleware/auditLogger');

/**
 * GET /api/testimonials
 * Public — get approved testimonials
 */
exports.getApprovedTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find({ approved: true })
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      status: 'success',
      results: testimonials.length,
      data: { testimonials },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/testimonials/all
 * Admin — get all testimonials including unapproved
 */
exports.getAllTestimonials = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [testimonials, total] = await Promise.all([
      Testimonial.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Testimonial.countDocuments(),
    ]);

    res.status(200).json({
      status: 'success',
      results: testimonials.length,
      data: {
        testimonials,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(total / limitNum),
          totalTestimonials: total,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/testimonials
 * Admin — create testimonial with optional image
 */
exports.createTestimonial = async (req, res, next) => {
  try {
    const { customerName, rating, review, featured, approved } = req.body;

    const testimonialData = {
      customerName,
      rating: Number(rating),
      review,
      featured: featured === 'true' || featured === true,
      approved: approved !== undefined ? (approved === 'true' || approved === true) : true,
    };

    // Process uploaded image
    if (req.file) {
      testimonialData.image = {
        url: req.file.path,
        publicId: req.file.filename,
      };
    }

    const testimonial = await Testimonial.create(testimonialData);

    await createAuditLog({
      adminId: req.admin._id,
      action: 'TESTIMONIAL_CREATE',
      resource: 'Testimonial',
      resourceId: testimonial._id,
      details: `Created testimonial from: ${testimonial.customerName}`,
      req,
    });

    res.status(201).json({
      status: 'success',
      message: 'Testimonial created successfully.',
      data: { testimonial },
    });
  } catch (error) {
    // Clean up uploaded image on failure
    if (req.file) {
      try {
        await cloudinary.uploader.destroy(req.file.filename);
      } catch (cleanupErr) {
        console.error('Cleanup error:', cleanupErr.message);
      }
    }
    next(error);
  }
};

/**
 * PUT /api/testimonials/:id
 * Admin — update testimonial
 */
exports.updateTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return next(new AppError('Testimonial not found.', 404));
    }

    const { customerName, rating, review, featured, approved } = req.body;

    if (customerName !== undefined) testimonial.customerName = customerName;
    if (rating !== undefined) testimonial.rating = Number(rating);
    if (review !== undefined) testimonial.review = review;
    if (featured !== undefined) testimonial.featured = featured === 'true' || featured === true;
    if (approved !== undefined) testimonial.approved = approved === 'true' || approved === true;

    // Handle new image upload
    if (req.file) {
      // Delete old image from Cloudinary
      if (testimonial.image && testimonial.image.publicId) {
        try {
          await cloudinary.uploader.destroy(testimonial.image.publicId);
        } catch (err) {
          console.error('Failed to delete old image:', err.message);
        }
      }

      testimonial.image = {
        url: req.file.path,
        publicId: req.file.filename,
      };
    }

    await testimonial.save();

    await createAuditLog({
      adminId: req.admin._id,
      action: 'TESTIMONIAL_UPDATE',
      resource: 'Testimonial',
      resourceId: testimonial._id,
      details: `Updated testimonial from: ${testimonial.customerName}`,
      req,
    });

    res.status(200).json({
      status: 'success',
      message: 'Testimonial updated successfully.',
      data: { testimonial },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/testimonials/:id
 * Admin — delete testimonial and its image
 */
exports.deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return next(new AppError('Testimonial not found.', 404));
    }

    // Delete image from Cloudinary
    if (testimonial.image && testimonial.image.publicId) {
      try {
        await cloudinary.uploader.destroy(testimonial.image.publicId);
      } catch (err) {
        console.error('Failed to delete image:', err.message);
      }
    }

    await Testimonial.findByIdAndDelete(req.params.id);

    await createAuditLog({
      adminId: req.admin._id,
      action: 'TESTIMONIAL_DELETE',
      resource: 'Testimonial',
      resourceId: testimonial._id,
      details: `Deleted testimonial from: ${testimonial.customerName}`,
      req,
    });

    res.status(200).json({
      status: 'success',
      message: 'Testimonial deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
