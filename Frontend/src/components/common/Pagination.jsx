import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center space-x-2 my-10">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider border border-amber-300 rounded-xs disabled:opacity-40 disabled:cursor-not-allowed hover:bg-amber-50 text-amber-900 transition"
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-8 h-8 text-xs font-semibold rounded-xs transition ${
            currentPage === page
              ? 'bg-amber-900 text-amber-100'
              : 'border border-amber-200 text-gray-700 hover:bg-amber-50'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider border border-amber-300 rounded-xs disabled:opacity-40 disabled:cursor-not-allowed hover:bg-amber-50 text-amber-900 transition"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
