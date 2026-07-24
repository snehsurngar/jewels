import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-amber-950 text-amber-100 pt-16 pb-8 border-t border-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <span className="text-3xl font-serif tracking-widest text-amber-400 font-bold uppercase">
                JEWELS
              </span>
              <span className="block text-[10px] tracking-[0.3em] text-amber-300/80 uppercase">
                LUXURY COLLECTION
              </span>
            </Link>
            <p className="text-amber-200/80 text-sm leading-relaxed">
              Crafting timeless elegance and bespoke jewellery since 1995. Every piece carries our promise of purity, perfection, and unparalleled craftsmanship.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-amber-900/60 flex items-center justify-center text-amber-300 hover:bg-amber-600 hover:text-white transition">
                <FaInstagram />
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-amber-900/60 flex items-center justify-center text-amber-300 hover:bg-amber-600 hover:text-white transition">
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif text-amber-300 mb-4 tracking-wider uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-amber-200/80">
              <li><Link to="/" className="hover:text-amber-400 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition">About Our Heritage</Link></li>
              <li><Link to="/products" className="hover:text-amber-400 transition">All Jewellery Products</Link></li>
              <li><Link to="/testimonials" className="hover:text-amber-400 transition">Client Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-lg font-serif text-amber-300 mb-4 tracking-wider uppercase">
              Popular Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-amber-200/80">
              <li><Link to="/products?category=Rings" className="hover:text-amber-400 transition">Gold & Diamond Rings</Link></li>
              <li><Link to="/products?category=Necklaces" className="hover:text-amber-400 transition">Bridal Necklaces</Link></li>
              <li><Link to="/products?category=Earrings" className="hover:text-amber-400 transition">Handcrafted Earrings</Link></li>
              <li><Link to="/products?category=Bangles" className="hover:text-amber-400 transition">Traditional Bangles</Link></li>
              <li><Link to="/products?category=Mangalsutra" className="hover:text-amber-400 transition">Designer Mangalsutras</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-serif text-amber-300 mb-4 tracking-wider uppercase">
              Visit Boutique
            </h3>
            <ul className="space-y-3 text-sm text-amber-200/80">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-amber-400 mt-1 flex-shrink-0" />
                <span>123 Jewelers Hub, Gold Market Road, Mumbai, Maharashtra - 400001</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhoneAlt className="text-amber-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-amber-400 flex-shrink-0" />
                <span>inquiry@jewels.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-amber-900/60 pt-6 mt-6 text-center text-xs text-amber-400/60">
          <p>© {new Date().getFullYear()} Jewels. All Rights Reserved. Handcrafted with Precision.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
