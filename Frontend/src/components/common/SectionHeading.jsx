import React from 'react';

const SectionHeading = ({ title, subtitle, centered = true, dark = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <span
          className={`text-xs font-semibold tracking-widest uppercase font-sans mb-2 block ${
            dark ? 'text-amber-400' : 'text-amber-700'
          }`}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-serif tracking-tight font-medium ${
          dark ? 'text-amber-100' : 'text-gray-900'
        }`}
      >
        {title}
      </h2>
      <div className={`mt-4 flex items-center gap-2 ${centered ? 'justify-center' : 'justify-start'}`}>
        <div className="h-[1px] w-12 bg-amber-400"></div>
        <div className="w-2 h-2 rotate-45 border border-amber-600 bg-amber-200"></div>
        <div className="h-[1px] w-12 bg-amber-400"></div>
      </div>
    </div>
  );
};

export default SectionHeading;
