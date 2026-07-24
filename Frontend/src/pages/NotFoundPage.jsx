import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-7xl font-serif text-amber-900 font-bold mb-4">404</h1>
      <h2 className="text-2xl font-serif text-gray-800 mb-2">Page Not Found</h2>
      <p className="text-gray-500 text-sm max-w-md mb-8">
        The luxury piece or page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-amber-900 text-amber-100 text-xs font-bold uppercase tracking-widest rounded-xs hover:bg-amber-800 transition"
      >
        Back to Home Page
      </Link>
    </div>
  );
};

export default NotFoundPage;
