import React, { useEffect, useState } from 'react';
import { productService } from '../../services/productService';
import ProductCard from '../common/ProductCard';
import SectionHeading from '../common/SectionHeading';
import LoadingSpinner from '../common/LoadingSpinner';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await productService.getFeatured();
        setProducts(response.data?.data?.products || []);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!products.length) return null;

  return (
    <section className="py-16 bg-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Masterpieces"
          subtitle="Handpicked for Perfection"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
