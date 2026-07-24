import React, { useState } from 'react';
import { HiX, HiPhone } from 'react-icons/hi';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { inquiryService } from '../../services/inquiryService';
import { toast } from 'react-toastify';

const InquiryModal = ({ productName, productId, onClose }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    instagramId: '',
    message: `Hi, I am interested in inquiring about "${productName}". Please share details.`,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.phone || !formData.message) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      await inquiryService.submitInquiry({
        ...formData,
        productName,
        productId,
      });
      toast.success('Your inquiry has been submitted successfully! We will reach out soon.');
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const encodedMsg = encodeURIComponent(
    `Hello! I would like to inquire about: ${productName}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-amber-200">
        {/* Header */}
        <div className="bg-amber-950 text-white p-5 flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-amber-400 font-semibold block">
              Inquire About Item
            </span>
            <h3 className="text-xl font-serif font-medium text-amber-100 line-clamp-1">
              {productName}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-amber-300 hover:text-white transition p-1"
          >
            <HiX className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Contact Buttons */}
        <div className="p-4 bg-amber-50/60 border-b border-amber-100 flex flex-wrap gap-2 justify-center">
          <a
            href="tel:+919876543210"
            className="flex-1 min-w-[110px] flex items-center justify-center gap-1.5 py-2 px-3 bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold rounded-md transition"
          >
            <HiPhone /> Call Now
          </a>
          <a
            href={`https://wa.me/919876543210?text=${encodedMsg}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 min-w-[110px] flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-md transition"
          >
            <FaWhatsapp /> WhatsApp
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="flex-1 min-w-[110px] flex items-center justify-center gap-1.5 py-2 px-3 bg-pink-700 hover:bg-pink-800 text-white text-xs font-semibold rounded-md transition"
          >
            <FaInstagram /> Instagram
          </a>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Instagram ID (Optional)
            </label>
            <input
              type="text"
              name="instagramId"
              value={formData.instagramId}
              onChange={handleChange}
              placeholder="@yourhandle"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
              Message *
            </label>
            <textarea
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none text-sm resize-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-gray-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-semibold uppercase tracking-widest rounded-md shadow-md transition disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Inquiry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InquiryModal;
