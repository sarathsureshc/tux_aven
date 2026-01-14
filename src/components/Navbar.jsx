import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/collections', label: 'Collections' },
    { path: '/services', label: 'Services' },
    { path: '/experience', label: 'Experience' },
    { path: '/locations', label: 'Locations' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
        isScrolled 
          ? 'w-[95%] max-w-7xl' 
          : 'w-[98%] max-w-7xl'
      }`}
    >
      <div 
        className={`backdrop-blur-xl bg-primary-black/40 border border-soft-white/10 rounded-2xl transition-all duration-500 ${
          isScrolled 
            ? 'shadow-2xl shadow-primary-black/50 bg-primary-black/60' 
            : 'shadow-xl shadow-primary-black/30'
        }`}
      >
        <div className="px-6 sm:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img
              src="/logos/logo-with-text.png"
              alt="TUXAVEN"
              className="h-12 md:h-16 w-auto hidden sm:block"
            />
            <img
              src="/logos/logo-only.png"
              alt="TUXAVEN"
              className="h-12 w-auto sm:hidden"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-soft-white hover:text-gold-accent transition-colors duration-300 font-inter font-medium tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-soft-white p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="mt-2 backdrop-blur-xl bg-primary-black/80 border border-soft-white/10 rounded-2xl shadow-2xl"
        >
          <div className="px-6 pt-4 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-soft-white hover:text-gold-accent hover:bg-soft-white/5 transition-all duration-300 font-inter font-medium tracking-wide py-3 px-4 rounded-lg text-base"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
