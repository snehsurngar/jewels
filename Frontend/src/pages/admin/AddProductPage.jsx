import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../../services/productService';
import { toast } from 'react-toastify';

const AddProductPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Rings',
    price: '',
    description: '',
    weight: '',
    material: 'Gold',
    purity: '22K',
    stockStatus: 'In Stock',
    featured: false,
    productCode: '',
    collection: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleFileChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      images.forEach((file) => {
        data.append('images', file);
      });

      await productService.createProduct(data);
      toast.success('Product created successfully!');
      navigate('/secure-admin-portal-2026/products');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold text-gray-900">Add New Jewellery Product</h1>
        <p className="text-xs text-gray-500">Upload details and images for catalogue display.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl border border-gray-200 shadow-xs space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Royal Diamond Solitaire Ring"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Product Code (SKU) *
            </label>
            <input
              type="text"
              name="productCode"
              required
              value={formData.productCode}
              onChange={handleChange}
              placeholder="e.g. RING-GLD-001"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600 bg-white"
            >
              {['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Bangles', 'Pendants', 'Chains', 'Anklets', 'Mangalsutra', 'Sets', 'Other'].map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Material *
            </label>
            <select
              name="material"
              value={formData.material}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600 bg-white"
            >
              {['Gold', 'Silver', 'Platinum', 'Diamond', 'Rose Gold', 'White Gold', 'Other'].map((mat) => (
                <option key={mat} value={mat}>{mat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Price (INR) *
            </label>
            <input
              type="number"
              name="price"
              required
              min="0"
              value={formData.price}
              onChange={handleChange}
              placeholder="45000"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Purity (e.g. 22K, 18K, 925 Silver)
            </label>
            <input
              type="text"
              name="purity"
              value={formData.purity}
              onChange={handleChange}
              placeholder="22K Gold"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Weight (e.g. 12.5g)
            </label>
            <input
              type="text"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="12.5 grams"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Collection Name
            </label>
            <input
              type="text"
              name="collection"
              value={formData.collection}
              onChange={handleChange}
              placeholder="Bridal Heritage 2026"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            name="description"
            rows={4}
            required
            value={formData.description}
            onChange={handleChange}
            placeholder="Detailed description of craftsmanship..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600 resize-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
            Upload Product Images (JPEG, PNG, WebP — Max 5MB each)
          </label>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-amber-100 file:text-amber-900 hover:file:bg-amber-200"
          />
        </div>

        <div className="flex items-center space-x-3 pt-2">
          <input
            type="checkbox"
            id="featured"
            name="featured"
            checked={formData.featured}
            onChange={handleChange}
            className="w-4 h-4 text-amber-600 rounded-xs border-gray-300 focus:ring-amber-500"
          />
          <label htmlFor="featured" className="text-xs font-semibold text-gray-700 uppercase">
            Mark as Featured Product
          </label>
        </div>

        <div className="pt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-gray-900"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-md shadow-md transition disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Save Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProductPage;
