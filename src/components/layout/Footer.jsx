import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black/50 backdrop-blur-sm text-gray-400 px-4 sm:px-6 lg:px-12 py-12 lg:py-16 mt-20 border-t border-white/10">
      <div className="max-w-[1920px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm lg:text-base">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition text-sm">About Us</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Careers</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Press</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm lg:text-base">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition text-sm">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">FAQs</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Feedback</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm lg:text-base">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition text-sm">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Cookie Preferences</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Content Guidelines</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm lg:text-base">Connect</h3>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition text-sm">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition text-sm">YouTube</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">&copy; 2024 Streamio. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-gray-500 hover:text-white transition">Privacy</a>
              <span className="text-gray-700">•</span>
              <a href="#" className="text-sm text-gray-500 hover:text-white transition">Terms</a>
              <span className="text-gray-700">•</span>
              <a href="#" className="text-sm text-gray-500 hover:text-white transition">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;