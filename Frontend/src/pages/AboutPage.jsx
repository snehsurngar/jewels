import React from 'react';
import SEO from '../components/common/SEO';
import SectionHeading from '../components/common/SectionHeading';
import { GiBarbedSun, GiDiamondRing, GiCrown } from 'react-icons/gi';

const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Our Heritage"
        description="Learn about the heritage, mission, craftsmanship and quality promise of Jewels."
      />

      {/* Header Banner */}
      <div className="bg-amber-950 text-amber-100 py-16 text-center border-b border-amber-900">
        <h1 className="text-4xl md:text-5xl font-serif text-amber-200">Our Heritage & Craft</h1>
        <p className="text-xs uppercase tracking-widest text-amber-400 mt-2 font-medium">
          A Legacy of Pure Perfection Since 1995
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              The Journey
            </span>
            <h2 className="text-3xl font-serif text-gray-900 font-medium">
              Three Decades of Masterful Artistry
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Founded in 1995, Jewels began as a modest atelier driven by a single passion: to transform precious gold, platinum, and diamonds into wearable art. Today, we stand as a symbol of trust, purity, and unmatched design excellence.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Every creation in our collection is handcrafted by skilled artisans who inherit centuries-old traditions of Indian and contemporary jewellery crafting.
            </p>
          </div>
          <div className="h-96 rounded-xl overflow-hidden shadow-xl border border-amber-200">
            <img
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800"
              alt="Jewellery Crafting"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-amber-50/50 p-8 rounded-xl border border-amber-100 space-y-3 text-center">
            <GiBarbedSun className="text-4xl text-amber-700 mx-auto" />
            <h3 className="text-xl font-serif font-medium text-gray-900">Our Mission</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              To deliver certified, ethically sourced luxury jewellery that celebrates every milestone of life with elegance and perfection.
            </p>
          </div>

          <div className="bg-amber-50/50 p-8 rounded-xl border border-amber-100 space-y-3 text-center">
            <GiCrown className="text-4xl text-amber-700 mx-auto" />
            <h3 className="text-xl font-serif font-medium text-gray-900">Our Vision</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              To be globally revered as the pinnacle of handcrafted luxury, setting benchmarks in quality, design innovation, and customer trust.
            </p>
          </div>

          <div className="bg-amber-50/50 p-8 rounded-xl border border-amber-100 space-y-3 text-center">
            <GiDiamondRing className="text-4xl text-amber-700 mx-auto" />
            <h3 className="text-xl font-serif font-medium text-gray-900">Our Promise</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              100% BIS Hallmarked purity, conflict-free certified diamonds, and complete transparency in every transaction.
            </p>
          </div>
        </div>

        {/* Craftsmanship Highlights */}
        <div className="bg-amber-950 text-white rounded-xl p-10 md:p-14 space-y-6 text-center border border-amber-900 shadow-xl">
          <SectionHeading title="Quality Promise" subtitle="Certified Standards" dark={true} />
          <p className="max-w-3xl mx-auto text-amber-100/90 text-sm leading-relaxed font-sans">
            We strictly adhere to international gemological standards. Every gemstone is individually inspected, and all gold items carry official government hallmark stamps.
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
