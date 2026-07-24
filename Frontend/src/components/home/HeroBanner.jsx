import React from 'react';
import { Link } from 'react-router-dom';

const HeroBanner = () => {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-amber-950 overflow-hidden text-white pt-12">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 transform scale-105 transition-transform duration-1000"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1920")',
        }}
      />

      {/* Radial Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950/60 via-amber-950/80 to-amber-950" />

      {/* Content */}
      <div className="relative max-w-4xl mx-auto px-6 text-center z-10 flex flex-col items-center gap-6 animate-fade-in-up py-16">
        <span className="inline-block text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-amber-400 border-b border-amber-500/50 pb-1 font-sans">
          Handcrafted Luxury Jewellery
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight text-amber-100 font-medium">
          Timeless Elegance, <br />
          <span className="italic text-amber-300 font-serif">Pure Craftsmanship</span>
        </h1>

        <p className="max-w-2xl mx-auto text-amber-200/80 text-sm md:text-base font-light leading-relaxed">
          Discover bespoke gold, platinum, and diamond creations crafted for life’s most precious celebrations.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            to="/products"
            className="w-full sm:w-auto px-8 py-3.5 bg-amber-600 hover:bg-amber-500 text-amber-950 text-xs font-bold uppercase tracking-widest rounded-sm transition shadow-lg text-center"
          >
            Explore Collection
          </Link>
          <Link
            to="/about"
            className="w-full sm:w-auto px-8 py-3.5 border border-amber-400/60 hover:bg-amber-400/10 text-amber-200 text-xs font-semibold uppercase tracking-widest rounded-sm transition text-center"
          >
            Our Heritage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
