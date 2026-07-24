import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import InquiryModal from '../components/common/InquiryModal';
import SEO from '../components/common/SEO';
import { HiOutlineShieldCheck, HiOutlineTruck, HiOutlineSparkles } from 'react-icons/hi';
import { FaWhatsapp, FaPhone } from 'react-icons/fa';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await productService.getProduct(id);
        const data = res.data?.data?.product;
        setProduct(data);
        if (data?.images?.length) {
          setSelectedImage(data.images[0].url);
        }
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <LoadingSpinner fullPage={false} />;
  if (!product) {
    return (
      <div className="max-w-4xl mx-auto py-20 text-center">
        <h2 className="text-2xl font-serif text-gray-800">Product Not Found</h2>
        <Link to="/products" className="mt-4 inline-block text-amber-700 underline text-sm">
          Return to Products
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={product.name} description={product.description} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <div className="text-xs text-gray-500 mb-8 space-x-2">
          <Link to="/" className="hover:text-amber-700">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-amber-700">Products</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-amber-50/40 rounded-lg overflow-hidden border border-amber-100 shadow-sm">
              <img
                src={selectedImage || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img.url)}
                    className={`w-20 h-20 rounded-md overflow-hidden border-2 transition ${
                      selectedImage === img.url ? 'border-amber-600' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-widest px-2.5 py-0.5 bg-amber-100 text-amber-900 rounded-xs">
                  {product.category}
                </span>
                <span className="text-xs text-gray-500">Code: {product.productCode}</span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-serif text-gray-900 font-medium mb-3">
                {product.name}
              </h1>
              <div className="text-2xl font-serif font-bold text-amber-900">
                ₹{Number(product.price).toLocaleString('en-IN')}
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed border-t border-b border-gray-100 py-4">
              {product.description}
            </p>

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 gap-4 bg-amber-50/40 p-4 rounded-lg border border-amber-100 text-xs">
              <div>
                <span className="text-gray-500 uppercase tracking-wider block">Material:</span>
                <span className="font-semibold text-gray-900">{product.material}</span>
              </div>
              {product.purity && (
                <div>
                  <span className="text-gray-500 uppercase tracking-wider block">Purity:</span>
                  <span className="font-semibold text-gray-900">{product.purity}</span>
                </div>
              )}
              {product.weight && (
                <div>
                  <span className="text-gray-500 uppercase tracking-wider block">Gross Weight:</span>
                  <span className="font-semibold text-gray-900">{product.weight}</span>
                </div>
              )}
              {product.collection && (
                <div>
                  <span className="text-gray-500 uppercase tracking-wider block">Collection:</span>
                  <span className="font-semibold text-gray-900">{product.collection}</span>
                </div>
              )}
            </div>

            {/* Availability */}
            <div className="flex items-center space-x-2 text-xs">
              <span className="text-gray-500">Status:</span>
              <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-xs border border-emerald-200">
                {product.stockStatus || 'In Stock'}
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 space-y-3">
              <button
                onClick={() => setIsInquiryOpen(true)}
                className="w-full py-4 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-xs shadow-md transition"
              >
                Inquire Now
              </button>

              <div className="flex gap-3">
                <a
                  href={`https://wa.me/919876543210?text=Inquiry%20for%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider rounded-xs flex items-center justify-center gap-2 transition"
                >
                  <FaWhatsapp /> WhatsApp Inquiry
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex-1 py-3 border border-amber-900 text-amber-950 hover:bg-amber-50 text-xs font-semibold uppercase tracking-wider rounded-xs flex items-center justify-center gap-2 transition"
                >
                  <FaPhone /> Call Store
                </a>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-gray-100 grid grid-cols-3 gap-2 text-center text-[11px] text-gray-600">
              <div className="space-y-1">
                <HiOutlineShieldCheck className="w-5 h-5 mx-auto text-amber-700" />
                <span>100% Certified Purity</span>
              </div>
              <div className="space-y-1">
                <HiOutlineTruck className="w-5 h-5 mx-auto text-amber-700" />
                <span>Insured Express Delivery</span>
              </div>
              <div className="space-y-1">
                <HiOutlineSparkles className="w-5 h-5 mx-auto text-amber-700" />
                <span>Lifetime Maintenance</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isInquiryOpen && (
        <InquiryModal
          productName={product.name}
          productId={product._id}
          onClose={() => setIsInquiryOpen(false)}
        />
      )}
    </>
  );
};

export default ProductDetailPage;
