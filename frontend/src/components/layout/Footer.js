import React from 'react';
import { FiFilm, FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="glass-effect border-t border-dark-700 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <FiFilm className="text-3xl text-red-600" />
              <span className="text-2xl font-bold gradient-text">CineVerse</span>
            </div>
            <p className="text-gray-400 mb-4">
              Your ultimate destination for film recommendations and reviews. 
              Discover, rate, and share your favorite movies with the community.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <FiGithub className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <FiTwitter className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <FiInstagram className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition-colors">Browse Films</a></li>
              <li><a href="/my-reviews" className="text-gray-400 hover:text-white transition-colors">My Reviews</a></li>
              <li><a href="/login" className="text-gray-400 hover:text-white transition-colors">Login</a></li>
              <li><a href="/register" className="text-gray-400 hover:text-white transition-colors">Sign Up</a></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} CineVerse. All rights reserved. Built with ❤️ for film lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;