import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary-black border-t border-muted-grey/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Tagline */}
          <div className="space-y-4">
            <img
              src="/logos/logo-with-text.png"
              alt="TUXAVEN"
              className="h-12 w-auto"
            />
            <p className="text-muted-grey text-base">
              Exclusively for you
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-soft-white font-playfair text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/collections" className="text-muted-grey hover:text-gold-accent transition-colors duration-300">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-grey hover:text-gold-accent transition-colors duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/experience" className="text-muted-grey hover:text-gold-accent transition-colors duration-300">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-grey hover:text-gold-accent transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-soft-white font-playfair text-xl mb-4">Visit Us</h3>
            <div className="space-y-4">
              <div>
                <p className="text-soft-white font-medium">Calicut</p>
                <p className="text-muted-grey text-base">Premium Wedding Suits</p>
              </div>
              <div>
                <p className="text-soft-white font-medium">Kottakkal</p>
                <p className="text-muted-grey text-base">Tailored Excellence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-muted-grey/20 text-center">
          <p className="text-muted-grey text-sm">
            © {new Date().getFullYear()} TUXAVEN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
