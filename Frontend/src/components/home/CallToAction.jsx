import React, { useState } from 'react';
import InquiryModal from '../common/InquiryModal';

const CallToAction = () => {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  return (
    <section className="py-20 bg-amber-900 text-amber-100 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-300">
          Personalized Consultation
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-white font-medium">
          Looking for Something Unique?
        </h2>
        <p className="text-amber-200/80 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Book an appointment with our master craftsmen or request a custom inquiry for bespoke bridal jewellery.
        </p>
        <div>
          <button
            onClick={() => setIsInquiryOpen(true)}
            className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-bold uppercase tracking-widest rounded-xs shadow-lg transition"
          >
            Request Inquiry Now
          </button>
        </div>
      </div>

      {isInquiryOpen && (
        <InquiryModal
          productName="Bespoke Jewellery Inquiry"
          onClose={() => setIsInquiryOpen(false)}
        />
      )}
    </section>
  );
};

export default CallToAction;
