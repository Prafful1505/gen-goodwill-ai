import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-row justify-between items-center flex-wrap gap-8">
        {/* Logo and Tagline */}
        <div className="flex items-center space-x-4">
          <span className="text-2xl font-bold text-blue-600">Gen Goodwill</span>
          <p className="text-gray-600 text-sm max-w-xs">
            Inspire everyday people to share their passion for brands through captivating content.{' '}
            <a href="#" className="text-blue-600 hover:underline">Read more</a>
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-12">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Going Places</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-blue-600">Home</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600">Submit Creator</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-blue-600">Terms</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600">Privacy</a></li>
            </ul>
          </div>
        </div>

        {/* Contact and Social */}
        <div className="text-right">
          <h3 className="font-semibold text-gray-900 mb-3">Chat Us</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-600 hover:text-blue-600">gengoodwill.us</a></li>
            <li><a href="#" className="text-gray-600 hover:text-blue-600">gengoodwill.me</a></li>
            <li><a href="mailto:hello@gengoodwill.me" className="text-gray-600 hover:text-blue-600">hello@gengoodwill.me</a></li>
          </ul>
          <button className="mt-4 px-4 py-2 bg-white text-blue-600 border-2 border-blue-600 rounded hover:bg-blue-600 hover:text-white transition-colors duration-200">
            CONTACT US
          </button>
        </div>

        {/* Copyright */}
        <div className="w-full text-center mt-6 text-gray-600 text-sm">
          2025 ©gengoodwill.me - made in India 🇮🇳
        </div>
      </div>
    </footer>
  );
};

export default Footer;