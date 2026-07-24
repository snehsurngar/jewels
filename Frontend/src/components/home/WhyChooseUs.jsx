import React from 'react';
import SectionHeading from '../common/SectionHeading';
import { GiBigDiamondRing, GiGoldBar, GiDiploma, GiRibbonMedal } from 'react-icons/gi';

const features = [
  {
    icon: GiGoldBar,
    title: '100% Certified Purity',
    description: 'Every piece comes with BIS Hallmark certification ensuring authentic purity.',
  },
  {
    icon: GiBigDiamondRing,
    title: 'Bespoke Craftsmanship',
    description: 'Master artisans with decades of experience crafting intricate designs.',
  },
  {
    icon: GiDiploma,
    title: 'Transparent Pricing',
    description: 'Fair gold rates and clear breakup of making charges with zero hidden costs.',
  },
  {
    icon: GiRibbonMedal,
    title: 'Lifetime Guarantee',
    description: 'Complimentary cleaning, polishing, and maintenance support for life.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-amber-950 text-amber-100 border-t border-b border-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose Jewels"
          subtitle="Our Commitment to Excellence"
          dark={true}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-amber-900/40 border border-amber-800/80 p-8 rounded-xl text-center hover:border-amber-400 hover:bg-amber-900/60 transition duration-300 flex flex-col items-center shadow-md"
              >
                <div className="w-16 h-16 rounded-full bg-amber-800/80 text-amber-300 flex items-center justify-center text-3xl mb-5 border border-amber-600/40 shadow-inner">
                  <Icon />
                </div>
                <h3 className="text-lg font-serif text-amber-100 font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-amber-200/90 leading-relaxed font-sans">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
