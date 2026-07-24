import React, { useState } from 'react';
import SEO from '../components/common/SEO';
import { inquiryService } from '../services/inquiryService';
import { toast } from 'react-toastify';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    instagramId: '',
    message: '',
    productName: 'General Contact Inquiry',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await inquiryService.submitInquiry(formData);
      toast.success('Thank you for contacting us! We will respond shortly.');
      setFormData({
        customerName: '',
        phone: '',
        instagramId: '',
        message: '',
        productName: 'General Contact Inquiry',
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Contact Us" description="Get in touch with Jewels luxury boutique." />

      <div className="bg-amber-950 text-amber-100 py-12 text-center border-b border-amber-900">
        <h1 className="text-4xl font-serif text-amber-200">Contact Our Boutique</h1>
        <p className="text-xs uppercase tracking-widest text-amber-400 mt-2">
          We would love to assist you with your jewellery inquiries
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details & Map */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                Get In Touch
              </span>
              <h2 className="text-3xl font-serif text-gray-900 font-medium mt-1 mb-4">
                Visit or Reach Us
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Whether you need guidance choosing an engagement ring or custom wedding jewellery, our experts are here to help.
              </p>
            </div>

            <div className="space-y-4 text-sm text-gray-700">
              <div className="flex items-start gap-4 p-4 bg-amber-50/50 rounded-lg border border-amber-100">
                <FaMapMarkerAlt className="text-amber-700 text-xl mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 font-serif">Boutique Address</h4>
                  <p className="text-xs text-gray-600">123 Jewelers Hub, Gold Market Road, Mumbai, Maharashtra - 400001</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-amber-50/50 rounded-lg border border-amber-100">
                <FaPhoneAlt className="text-amber-700 text-xl mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 font-serif">Phone Consultation</h4>
                  <p className="text-xs text-gray-600">+91 98765 43210 / +91 98765 43211</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-amber-50/50 rounded-lg border border-amber-100">
                <FaEnvelope className="text-amber-700 text-xl mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 font-serif">Email Us</h4>
                  <p className="text-xs text-gray-600">inquiry@jewels.com</p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="h-64 rounded-lg overflow-hidden border border-amber-200 shadow-xs">
              <iframe
                title="Boutique Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.818818818818!2d72.83!3d18.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDU3JzAwLjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-md border border-amber-100 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif text-gray-900 font-medium mb-2">Send a Direct Message</h3>
              <p className="text-xs text-gray-500 mb-6">Fill out the form below and our team will get back to you within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xs text-sm focus:ring-1 focus:ring-amber-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xs text-sm focus:ring-1 focus:ring-amber-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                    Instagram Handle (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.instagramId}
                    onChange={(e) => setFormData({ ...formData, instagramId: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xs text-sm focus:ring-1 focus:ring-amber-600 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-xs text-sm focus:ring-1 focus:ring-amber-600 outline-hidden resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-amber-900 hover:bg-amber-800 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-xs transition disabled:opacity-50 shadow-md"
                >
                  {loading ? 'Sending...' : 'Submit Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
