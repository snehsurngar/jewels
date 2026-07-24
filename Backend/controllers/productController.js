/**
 * Product Controller
 * CRUD operations for jewellery products
 * Public: get all, get by ID, get featured
 * Admin: create, update, delete (with Cloudinary image management)
 */

const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');
const AppError = require('../utils/AppError');
const { createAuditLog } = require('../middleware/auditLogger');

/**
 * GET /api/products
 * Public — list products with search, filter, sort, pagination
 */
exports.getAllProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      material,
      search,
      sort = 'newest',
      minPrice,
      maxPrice,
    } = req.query;

    // Build filter
    const filter = {};

    if (category) filter.category = category;
    if (material) filter.material = material;

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Sort options
    const sortOptions = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      name_asc: { name: 1 },
      name_desc: { name: -1 },
    };

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort(sortOptions[sort] || sortOptions.newest)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Product.countDocuments(filter),
    ]);

    res.status(200).json({
      status: 'success',
      results: products.length,
      data: {
        products,
        pagination: {
          currentPage: pageNum,
          totalPages: Math.ceil(total / limitNum),
          totalProducts: total,
          hasNext: pageNum * limitNum < total,
          hasPrev: pageNum > 1,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/products/featured
 * Public — get featured products
 */
exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(8)
      .lean();

    res.status(200).json({
      status: 'success',
      results: products.length,
      data: { products },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/products/:id
 * Public — get single product
 */
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).lean();

    if (!product) {
      return next(new AppError('Product not found.', 404));
    }

    res.status(200).json({
      status: 'success',
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/products
 * Admin — create product with images
 */
exports.createProduct = async (req, res, next) => {
  try {
    const { name, category, price, description, weight, material, purity, stockStatus, featured, productCode, collection } = req.body;

    // Process uploaded images
    const images = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        images.push({
          url: file.path,
          publicId: file.filename,
        });
      }
    }

    const product = await Product.create({
      name,
      category,
      price: Number(price),
      description,
      images,
      weight,
      material,
      purity,
      stockStatus,
      featured: featured === 'true' || featured === true,
      productCode,
      collection,
    });

    await createAuditLog({
      adminId: req.admin._id,
      action: 'PRODUCT_CREATE',
      resource: 'Product',
      resourceId: product._id,
      details: `Created product: ${product.name} (${product.productCode})`,
      req,
    });

    res.status(201).json({
      status: 'success',
      message: 'Product created successfully.',
      data: { product },
    });
  } catch (error) {
    // If product creation fails, clean up uploaded images
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          await cloudinary.uploader.destroy(file.filename);
        } catch (cleanupErr) {
          console.error('Cleanup error:', cleanupErr.message);
        }
      }
    }
    next(error);
  }
};

/**
 * PUT /api/products/:id
 * Admin — update product (optionally add/remove images)
 */
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return next(new AppError('Product not found.', 404));
    }

    const { name, category, price, description, weight, material, purity, stockStatus, featured, productCode, collection, removeImages } = req.body;

    // Update fields
    if (name !== undefined) product.name = name;
    if (category !== undefined) product.category = category;
    if (price !== undefined) product.price = Number(price);
    if (description !== undefined) product.description = description;
    if (weight !== undefined) product.weight = weight;
    if (material !== undefined) product.material = material;
    if (purity !== undefined) product.purity = purity;
    if (stockStatus !== undefined) product.stockStatus = stockStatus;
    if (featured !== undefined) product.featured = featured === 'true' || featured === true;
    if (productCode !== undefined) product.productCode = productCode;
    if (collection !== undefined) product.collection = collection;

    // Remove specified images from Cloudinary
    if (removeImages) {
      const imagesToRemove = Array.isArray(removeImages) ? removeImages : JSON.parse(removeImages);
      for (const publicId of imagesToRemove) {
        try {
          await cloudinary.uploader.destroy(publicId);
          product.images = product.images.filter((img) => img.publicId !== publicId);
        } catch (err) {
          console.error(`Failed to delete image ${publicId}:`, err.message);
        }
      }
    }

    // Add new images
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        product.images.push({
          url: file.path,
          publicId: file.filename,
        });
      }
    }

    await product.save();

    await createAuditLog({
      adminId: req.admin._id,
      action: 'PRODUCT_UPDATE',
      resource: 'Product',
      resourceId: product._id,
      details: `Updated product: ${product.name}`,
      req,
    });

    res.status(200).json({
      status: 'success',
      message: 'Product updated successfully.',
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/products/:id
 * Admin — delete product and its Cloudinary images
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return next(new AppError('Product not found.', 404));
    }

    // Delete images from Cloudinary
    for (const image of product.images) {
      try {
        await cloudinary.uploader.destroy(image.publicId);
      } catch (err) {
        console.error(`Failed to delete image ${image.publicId}:`, err.message);
      }
    }

    await Product.findByIdAndDelete(req.params.id);

    await createAuditLog({
      adminId: req.admin._id,
      action: 'PRODUCT_DELETE',
      resource: 'Product',
      resourceId: product._id,
      details: `Deleted product: ${product.name} (${product.productCode})`,
      req,
    });

    res.status(200).json({
      status: 'success',
      message: 'Product deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
