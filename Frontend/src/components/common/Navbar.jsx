import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX, HiPhone } from 'react-icons/hi';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="fixed w-full top-0 z-40 transition-all duration-300">
      {/* Top Banner */}
      <div className="bg-amber-950 text-amber-200 text-xs py-2 px-4 border-b border-amber-800/40">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-white transition">
              <HiPhone className="text-amber-400 text-sm" />
              <span>+91 98765 43210</span>
            </a>
            <span className="hidden sm:inline text-amber-600">|</span>
            <span className="hidden sm:inline">Certified Handcrafted Jewellery</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">
              <FaWhatsapp className="text-sm" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition">
              <FaInstagram className="text-sm" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white py-4 border-b border-amber-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <span className="text-2xl sm:text-3xl font-serif tracking-widest text-amber-900 font-bold uppercase group-hover:text-amber-700 transition">
              JEWELS
            </span>
            <span className="text-[10px] tracking-[0.3em] text-amber-700 uppercase -mt-1 font-sans">
              LUXURY COLLECTION
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs font-semibold tracking-wider uppercase transition-colors relative py-1 ${
                    isActive ? 'text-amber-700' : 'text-gray-700 hover:text-amber-700'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 hover:text-amber-700 focus:outline-none p-2"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <HiX className="w-7 h-7" /> : <HiMenu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-amber-100 px-6 pt-3 pb-6 flex flex-col gap-3 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`py-2 text-sm font-semibold uppercase tracking-wider ${
                  location.pathname === link.path ? 'text-amber-700 font-bold' : 'text-gray-700 hover:text-amber-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
