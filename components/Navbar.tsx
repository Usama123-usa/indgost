
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass-nav border-b border-indigo-100 transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="size-10 text-white bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary/40 transition-all">
              <span className="material-symbols-outlined text-[28px]">electric_bolt</span>
            </div>
            <div>
              <span className="text-xl font-display font-bold tracking-tight text-deep-indigo leading-none block">INDIGOST</span>
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase block">Group</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-semibold transition-colors relative after:content-[''] after:absolute after:h-0.5 after:bg-primary after:left-0 after:-bottom-1 after:transition-all ${
                  location.pathname === link.href 
                  ? 'text-primary after:w-full' 
                  : 'text-gray-500 hover:text-primary after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden md:flex">
            <Link to="/contact" className="relative group overflow-hidden bg-deep-indigo hover:bg-primary text-white text-sm font-bold py-2.5 px-6 rounded-lg transition-all shadow-lg shadow-indigo-900/20 flex items-center gap-2">
              Partner With Us
              <span className="material-symbols-outlined text-sm">handshake</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-deep-indigo hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 border-b border-indigo-100 backdrop-blur-xl animate-fade-in-down">
          <div className="px-6 pt-2 pb-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-base font-bold py-2 border-b border-indigo-50 ${
                  location.pathname === link.href ? 'text-primary' : 'text-gray-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="mt-4 bg-deep-indigo text-white text-center font-bold py-4 rounded-xl shadow-lg"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
