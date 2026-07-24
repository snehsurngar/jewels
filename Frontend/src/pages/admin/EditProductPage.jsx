import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService } from '../../services/productService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { toast } from 'react-toastify';

const EditProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [existingImages, setExistingImages] = useState([]);
  const [removeImages, setRemoveImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Rings',
    price: '',
    description: '',
    weight: '',
    material: 'Gold',
    purity: '',
    stockStatus: 'In Stock',
    featured: false,
    productCode: '',
    collection: '',
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await productService.getProduct(id);
        const p = res.data?.data?.product;
        if (p) {
          setFormData({
            name: p.name || '',
            category: p.category || 'Rings',
            price: p.price || '',
            description: p.description || '',
            weight: p.weight || '',
            material: p.material || 'Gold',
            purity: p.purity || '',
            stockStatus: p.stockStatus || 'In Stock',
            featured: p.featured || false,
            productCode: p.productCode || '',
            collection: p.collection || '',
          });
          setExistingImages(p.images || []);
        }
      } catch (error) {
        toast.error('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const toggleRemoveImage = (publicId) => {
    if (removeImages.includes(publicId)) {
      setRemoveImages(removeImages.filter((id) => id !== publicId));
    } else {
      setRemoveImages([...removeImages, publicId]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      if (removeImages.length > 0) {
        data.append('removeImages', JSON.stringify(removeImages));
      }

      newFiles.forEach((file) => {
        data.append('images', file);
      });

      await productService.updateProduct(id, data);
      toast.success('Product updated successfully!');
      navigate('/secure-admin-portal-2026/products');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage={false} />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-bold text-gray-900">Edit Product: {formData.name}</h1>
        <p className="text-xs text-gray-500">Update specifications or manage image gallery.</p>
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
              Price (INR) *
            </label>
            <input
              type="number"
              name="price"
              required
              value={formData.price}
              onChange={handleChange}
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-hidden focus:ring-1 focus:ring-amber-600 resize-none"
          />
        </div>

        {/* Existing Images Management */}
        {existingImages.length > 0 && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
              Existing Images (Click image to mark for deletion)
            </label>
            <div className="flex gap-4 flex-wrap">
              {existingImages.map((img) => {
                const isMarked = removeImages.includes(img.publicId);
                return (
                  <div
                    key={img.publicId}
                    onClick={() => toggleRemoveImage(img.publicId)}
                    className={`relative w-24 h-24 rounded-md overflow-hidden border-2 cursor-pointer transition ${
                      isMarked ? 'border-red-600 opacity-40 scale-95' : 'border-gray-200'
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                    {isMarked && (
                      <span className="absolute inset-0 bg-red-600/70 text-white font-bold text-xs flex items-center justify-center">
                        REMOVE
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Add New Images */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
            Add Additional Images
          </label>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setNewFiles(Array.from(e.target.files))}
            className="w-full text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-amber-100 file:text-amber-900"
          />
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
            disabled={submitting}
            className="px-6 py-2.5 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-md shadow-md transition disabled:opacity-50"
          >
            {submitting ? 'Updating...' : 'Update Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProductPage;
