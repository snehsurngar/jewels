import React, { useState, useEffect } from 'react';
import { testimonialService } from '../services/testimonialService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import SEO from '../components/common/SEO';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await testimonialService.getApproved();
        setTestimonials(res.data?.data?.testimonials || []);
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  return (
    <>
      <SEO title="Client Testimonials & Reviews" />

      <div className="bg-amber-950 text-amber-100 py-12 text-center border-b border-amber-900">
        <h1 className="text-4xl font-serif text-amber-200">Client Stories & Reviews</h1>
        <p className="text-xs uppercase tracking-widest text-amber-400 mt-2">
          Read what our esteemed patrons say about their Jewels experience
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {loading ? (
          <LoadingSpinner />
        ) : testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item) => (
              <div
                key={item._id}
                className="bg-white p-8 rounded-lg shadow-sm border border-amber-100 flex flex-col justify-between"
              >
                <div>
                  <FaQuoteLeft className="text-amber-300 text-3xl mb-4" />
                  <p className="text-gray-700 text-sm italic leading-relaxed mb-6">
                    "{item.review}"
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center gap-4">
                  {item.image?.url && (
                    <img
                      src={item.image.url}
                      alt={item.customerName}
                      className="w-12 h-12 rounded-full object-cover border border-amber-300"
                    />
                  )}
                  <div>
                    <h4 className="font-serif font-semibold text-gray-900 text-base">
                      {item.customerName}
                    </h4>
                    <div className="flex text-amber-500 text-xs mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar
                          key={i}
                          className={i < item.rating ? 'text-amber-500' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-10">No reviews published yet.</p>
        )}
      </div>
    </>
  );
};

export default TestimonialsPage;
