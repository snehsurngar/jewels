import React, { useEffect, useState } from 'react';
import { testimonialService } from '../../services/testimonialService';
import SectionHeading from '../common/SectionHeading';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const TestimonialSlider = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await testimonialService.getApproved();
        setTestimonials(response.data?.data?.testimonials || []);
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      }
    };
    fetchTestimonials();
  }, []);

  if (!testimonials.length) return null;

  return (
    <section className="py-16 bg-amber-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Words of Appreciation"
          subtitle="Customer Experiences"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {testimonials.slice(0, 3).map((item) => (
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
      </div>
    </section>
  );
};

export default TestimonialSlider;
