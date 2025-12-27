
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-indigo-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Bio */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="size-8 text-white bg-deep-indigo rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">electric_bolt</span>
              </div>
              <span className="text-xl font-bold text-deep-indigo">INDIGOST</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Pioneering Pakistan's transition to sustainable energy. We empower businesses and individuals with smart EV and solar technologies.
            </p>
            <div className="flex gap-4">
              <a href="#" className="size-10 rounded-full bg-indigo-50 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-all duration-300">
                <span className="material-symbols-outlined text-xl">public</span>
              </a>
              <a href="#" className="size-10 rounded-full bg-indigo-50 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-all duration-300">
                <span className="material-symbols-outlined text-xl">mail</span>
              </a>
              <a href="#" className="size-10 rounded-full bg-indigo-50 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-all duration-300">
                <span className="material-symbols-outlined text-xl">share</span>
              </a>
            </div>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="font-bold text-deep-indigo mb-6 uppercase text-xs tracking-widest">Solutions</h4>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-gray-500 hover:text-primary text-sm transition-colors">Home EV Chargers</Link></li>
              <li><Link to="/products" className="text-gray-500 hover:text-primary text-sm transition-colors">Commercial Stations</Link></li>
              <li><Link to="/services" className="text-gray-500 hover:text-primary text-sm transition-colors">Solar Integration</Link></li>
              <li><Link to="/services" className="text-gray-500 hover:text-primary text-sm transition-colors">Fleet Management</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold text-deep-indigo mb-6 uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-500 hover:text-primary text-sm transition-colors">About INDIGOST</Link></li>
              <li><Link to="/projects" className="text-gray-500 hover:text-primary text-sm transition-colors">Our Projects</Link></li>
              <li><Link to="/media" className="text-gray-500 hover:text-primary text-sm transition-colors">Media Hub</Link></li>
              <li><Link to="/contact" className="text-gray-500 hover:text-primary text-sm transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-deep-indigo mb-6 uppercase text-xs tracking-widest">Stay Charged</h4>
            <p className="text-gray-500 text-sm mb-4">Get the latest updates on EV infrastructure in Pakistan.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                className="w-full h-11 px-4 rounded-lg bg-indigo-50 border border-indigo-100 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm text-deep-indigo placeholder-gray-400" 
                placeholder="Email address" 
                type="email"
              />
              <button className="w-full h-11 bg-deep-indigo hover:bg-primary text-white text-sm font-bold rounded-lg transition-colors shadow-md hover:shadow-lg" type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-indigo-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p className="text-gray-400">© 2024 INDIGOST Group Pakistan. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-primary">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
