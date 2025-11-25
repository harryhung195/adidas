import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Products */}
          <div>
            <h3 className="font-bold text-sm mb-4 tracking-wider">PRODUCTS</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Shoes</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clothing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Release Dates</a></li>
            </ul>
          </div>

          {/* Sports */}
          <div>
            <h3 className="font-bold text-sm mb-4 tracking-wider">SPORTS</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Running</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Football</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Basketball</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Training</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Outdoor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Swimming</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-sm mb-4 tracking-wider">SUPPORT</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Help</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Customer Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Order Tracker</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h3 className="font-bold text-sm mb-4 tracking-wider">COMPANY INFO</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporate Sales</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
            </ul>
          </div>
        </div>

        {/* Social Media & Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-6 md:mb-0">
              <a href="#" className="hover:text-gray-400 transition-all hover:scale-110">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-gray-400 transition-all hover:scale-110">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-gray-400 transition-all hover:scale-110">
                <Twitter size={24} />
              </a>
              <a href="#" className="hover:text-gray-400 transition-all hover:scale-110">
                <Youtube size={24} />
              </a>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="email"
                placeholder="Email address"
                className="px-4 py-2 bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-white transition-colors"
              />
              <button className="px-6 py-2 bg-white text-black font-bold hover:bg-gray-200 transition-colors">
                SIGN UP
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>&copy; 2025 adidas Australia Pty Ltd. All Rights Reserved</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;