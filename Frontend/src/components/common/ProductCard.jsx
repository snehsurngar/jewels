import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineEye, HiOutlineShoppingBag } from 'react-icons/hi';
import InquiryModal from './InquiryModal';

const ProductCard = ({ product }) => {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const mainImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600';
  const hoverImage = product.images?.[1]?.url || mainImage;

  return (
    <>
      <div className="group bg-white rounded-xl overflow-hidden border border-amber-100/80 hover:border-amber-300 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-amber-50/40">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          {product.images?.length > 1 && (
            <img
              src={hoverImage}
              alt={`${product.name} alternate`}
              className="w-full h-full object-cover object-center absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.featured && (
              <span className="bg-amber-800 text-amber-100 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-sm">
                Featured
              </span>
            )}
            <span className="bg-white/90 backdrop-blur-sm text-amber-900 text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-sm border border-amber-200">
              {product.material}
            </span>
          </div>

          {/* Quick Actions overlay */}
          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <Link
              to={`/products/${product._id}`}
              className="w-10 h-10 rounded-full bg-white text-gray-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition shadow-md"
              title="View Details"
            >
              <HiOutlineEye className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsInquiryOpen(true)}
              className="w-10 h-10 rounded-full bg-amber-700 text-white flex items-center justify-center hover:bg-amber-800 transition shadow-md"
              title="Inquire Now"
            >
              <HiOutlineShoppingBag className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow justify-between bg-white">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-amber-700 font-semibold mb-1">
              {product.category} {product.purity ? `• ${product.purity}` : ''}
            </div>
            <Link to={`/products/${product._id}`}>
              <h3 className="text-lg font-serif font-medium text-gray-900 group-hover:text-amber-700 transition line-clamp-1 mb-2">
                {product.name}
              </h3>
            </Link>
            <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div>
            <div className="flex items-baseline justify-between pt-3 border-t border-gray-100 mb-4">
              <span className="text-xl font-serif font-bold text-amber-900">
                ₹{Number(product.price).toLocaleString('en-IN')}
              </span>
              {product.weight && (
                <span className="text-xs text-gray-500 font-sans">{product.weight}</span>
              )}
            </div>

            <button
              onClick={() => setIsInquiryOpen(true)}
              className="w-full py-2.5 px-4 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors shadow-sm hover:shadow-md"
            >
              Inquire Now
            </button>
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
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

export default ProductCard;
