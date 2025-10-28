import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-xl font-bold text-white">FurnitureHub</span>
            </div>
            <p className="text-sm text-gray-400 max-w-md">
              Your trusted marketplace for quality furniture. Buy and sell furniture with ease.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm hover:text-primary-500 transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-sm hover:text-primary-500 transition-colors">Products</Link></li>
              <li><Link to="/my-products" className="text-sm hover:text-primary-500 transition-colors">Sell</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-primary-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-sm hover:text-primary-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm hover:text-primary-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} FurnitureHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
