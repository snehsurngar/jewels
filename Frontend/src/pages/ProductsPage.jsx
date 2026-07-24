import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/common/ProductCard';
import Pagination from '../components/common/Pagination';
import LoadingSpinner from '../components/common/LoadingSpinner';
import SEO from '../components/common/SEO';
import { HiSearch } from 'react-icons/hi';

const categories = [
  'All',
  'Rings',
  'Necklaces',
  'Earrings',
  'Bracelets',
  'Bangles',
  'Pendants',
  'Chains',
  'Anklets',
  'Mangalsutra',
  'Sets',
];

const materials = ['All', 'Gold', 'Silver', 'Platinum', 'Diamond', 'Rose Gold', 'White Gold'];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });

  // Filters state from URL or default
  const selectedCategory = searchParams.get('category') || 'All';
  const selectedMaterial = searchParams.get('material') || 'All';
  const searchQuery = searchParams.get('search') || '';
  const sortBy = searchParams.get('sort') || 'newest';
  const currentPage = Number(searchParams.get('page')) || 1;

  const [searchInput, setSearchInput] = useState(searchQuery);

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 12,
        sort: sortBy,
      };

      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (selectedMaterial !== 'All') params.material = selectedMaterial;
      if (searchQuery) params.search = searchQuery;

      const res = await productService.getProducts(params);
      setProducts(res.data?.data?.products || []);
      setPagination(res.data?.data?.pagination || { currentPage: 1, totalPages: 1 });
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'All') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    newParams.set('page', '1'); // Reset to page 1 on filter change
    setSearchParams(newParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam('search', searchInput);
  };

  return (
    <>
      <SEO title="Jewellery Collection" description="Browse our handcrafted jewellery collection." />

      <div className="bg-amber-950 text-amber-100 py-12 text-center border-b border-amber-900">
        <h1 className="text-4xl font-serif text-amber-200">Our Exclusive Collection</h1>
        <p className="text-xs uppercase tracking-widest text-amber-400 mt-2 font-medium">
          Handcrafted Perfection for Every Occasion
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search & Filter Bar */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-amber-100 mb-10 flex flex-col gap-6">
          {/* Top Row: Search & Sort */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Search jewellery by name or code..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none text-sm"
              />
              <HiSearch className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            </form>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="text-xs uppercase font-semibold text-gray-600 whitespace-nowrap">
                Sort By:
              </span>
              <select
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white focus:ring-1 focus:ring-amber-600 outline-none w-full md:w-auto"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name_asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Bottom Row: Category & Material Filters */}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-4">
            {/* Category Pills */}
            <div>
              <span className="text-xs uppercase font-semibold tracking-wider text-amber-800 block mb-2">
                Category:
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => updateParam('category', cat)}
                    className={`px-3 py-1 text-xs rounded-full border transition font-medium ${
                      selectedCategory === cat
                        ? 'bg-amber-900 text-amber-100 border-amber-900'
                        : 'border-gray-200 text-gray-700 hover:border-amber-400 hover:text-amber-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Material Pills */}
            <div>
              <span className="text-xs uppercase font-semibold tracking-wider text-amber-800 block mb-2">
                Material:
              </span>
              <div className="flex flex-wrap gap-2">
                {materials.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => updateParam('material', mat)}
                    className={`px-3 py-1 text-xs rounded-full border transition font-medium ${
                      selectedMaterial === mat
                        ? 'bg-amber-800 text-amber-100 border-amber-800'
                        : 'border-gray-200 text-gray-700 hover:border-amber-400 hover:text-amber-900'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <LoadingSpinner fullPage={false} />
        ) : products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={(page) => updateParam('page', page)}
            />
          </>
        ) : (
          <div className="text-center py-20 bg-amber-50/20 rounded-xl border border-amber-100">
            <h3 className="text-xl font-serif text-gray-800 mb-2">No Jewellery Found</h3>
            <p className="text-sm text-gray-500">
              Try adjusting your search query or filter criteria.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductsPage;
