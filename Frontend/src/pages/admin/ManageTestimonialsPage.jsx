import React, { useState, useEffect } from 'react';
import { testimonialService } from '../../services/testimonialService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { toast } from 'react-toastify';
import { HiPlus, HiTrash, HiStar } from 'react-icons/hi';

const ManageTestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    rating: 5,
    review: '',
    approved: true,
  });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const res = await testimonialService.getAll();
      setTestimonials(res.data?.data?.testimonials || []);
    } catch (error) {
      toast.error('Failed to load testimonials');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('customerName', formData.customerName);
      data.append('rating', formData.rating);
      data.append('review', formData.review);
      data.append('approved', formData.approved);
      if (imageFile) data.append('image', imageFile);

      await testimonialService.createTestimonial(data);
      toast.success('Testimonial created successfully!');
      setShowAddModal(false);
      fetchTestimonials();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create testimonial');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await testimonialService.deleteTestimonial(id);
      toast.success('Testimonial deleted.');
      fetchTestimonials();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif font-bold text-gray-900">Manage Testimonials</h1>
          <p className="text-xs text-gray-500">Approve and publish customer feedback.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-md shadow-sm transition"
        >
          <HiPlus className="w-4 h-4" /> Add Review
        </button>
      </div>

      {loading ? (
        <LoadingSpinner fullPage={false} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div key={item._id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="font-serif font-bold text-gray-900">{item.customerName}</span>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="text-red-500 hover:text-red-700 text-xs"
                  >
                    <HiTrash className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex text-amber-500 text-xs mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <HiStar key={i} className={i < item.rating ? 'text-amber-500' : 'text-gray-200'} />
                  ))}
                </div>
                <p className="text-xs text-gray-600 leading-relaxed italic">"{item.review}"</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-xl max-w-md w-full space-y-4">
            <h3 className="text-lg font-serif font-bold text-gray-900">Add Testimonial</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <input
                type="text"
                placeholder="Customer Name"
                required
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="w-full p-2.5 border rounded-md text-sm outline-hidden"
              />
              <select
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                className="w-full p-2.5 border rounded-md text-sm outline-hidden bg-white"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>{r} Stars</option>
                ))}
              </select>
              <textarea
                placeholder="Review details..."
                required
                rows={3}
                value={formData.review}
                onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                className="w-full p-2.5 border rounded-md text-sm outline-hidden resize-none"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                className="w-full text-xs text-gray-500"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-900 text-amber-100 text-xs font-bold uppercase tracking-wider rounded-md"
                >
                  Save Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageTestimonialsPage;
