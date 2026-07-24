/**
 * Inquiry Controller
 * Public: submit inquiry (rate-limited)
 * Admin: view, update status, delete
 */

const Inquiry = require('../models/Inquiry');
const AppError = require('../utils/AppError');
const { createAuditLog } = require('../middleware/auditLogger');

/**
 * POST /api/inquiries
 * Public — submit a product inquiry
 */
exports.submitInquiry = async (req, res, next) => {
  try {
    const { customerName, phone, instagramId, message, productName, productId } = req.body;

    const inquiry = await Inquiry.create({
      customerName,
      phone,
      instagramId,
      message,
      productName,
      productId,
      ipAddress: req.ip,
    });

    // Return safe response (no IP address)
    res.status(201).json({
      status: 'success',
      message: 'Inquiry submitted successfully. We will contact you soon!',
      data: {
        inquiry: {
          id: inquiry._id,
          customerName: inquiry.customerName,
          productName: inquiry.productName,
          createdAt: inquiry.createdAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/inquiries
 * Admin — get all inquiries with pagination
 */
exports.getAllInquiries = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status } = req.query;

    const filter = {};
    if (status) filter.status = status;

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [inquiries, total, newCount] = await Promise.all([
      Inquiry.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .populate('productId', 'name productCode')
        .lean(),
      Inquiry.countDocuments(filter),
      Inquiry.countDocuments({ status: 'new' }),
    ]);

    res.status(200).json({
      status: 'success',
      results: inquiries.length,
      data: {
        inquiries,
        newCount,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(total / limitNum),
          totalInquiries: total,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/inquiries/:id
 * Admin — get single inquiry
 */
exports.getInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findById(req.params.id)
      .populate('productId', 'name productCode images')
      .lean();

    if (!inquiry) {
      return next(new AppError('Inquiry not found.', 404));
    }

    res.status(200).json({
      status: 'success',
      data: { inquiry },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/inquiries/:id
 * Admin — update inquiry status
 */
exports.updateInquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['new', 'read', 'responded', 'closed'].includes(status)) {
      return next(new AppError('Invalid status value.', 400));
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!inquiry) {
      return next(new AppError('Inquiry not found.', 404));
    }

    await createAuditLog({
      adminId: req.admin._id,
      action: 'INQUIRY_UPDATE',
      resource: 'Inquiry',
      resourceId: inquiry._id,
      details: `Updated inquiry status to: ${status}`,
      req,
    });

    res.status(200).json({
      status: 'success',
      message: 'Inquiry status updated.',
      data: { inquiry },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/inquiries/:id
 * Admin — delete inquiry
 */
exports.deleteInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);

    if (!inquiry) {
      return next(new AppError('Inquiry not found.', 404));
    }

    await createAuditLog({
      adminId: req.admin._id,
      action: 'INQUIRY_DELETE',
      resource: 'Inquiry',
      resourceId: inquiry._id,
      details: `Deleted inquiry from: ${inquiry.customerName}`,
      req,
    });

    res.status(200).json({
      status: 'success',
      message: 'Inquiry deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
