import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-accent text-white text-xs font-bold text-center py-2 px-4 tracking-wide uppercase relative z-50">
        🎁 50% Korting - Kerst Sale eindigt vanavond om 23:59
      </div>

      <header 
        className="sticky top-0 z-40 bg-white shadow-sm py-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <Link to="/" className="text-2xl font-extrabold tracking-tight text-gray-900 font-sans flex items-center gap-1">
                LumiXmas<span className="text-accent">.</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-sm font-medium text-gray-900 hover:text-accent transition-colors">Hoe werkt het?</button>
              <button onClick={() => scrollToSection('reviews')} className="text-sm font-medium text-gray-900 hover:text-accent transition-colors">Reviews</button>
              <button onClick={() => scrollToSection('faq')} className="text-sm font-medium text-gray-900 hover:text-accent transition-colors">FAQ</button>
            </nav>

            {/* Icons & CTA */}
            <div className="flex items-center space-x-4">
              <Link to="/cart" className="relative text-gray-900 hover:text-accent transition-colors mr-2">
                <ShoppingBag size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </Link>
              
              <div className="hidden sm:block">
                <Button variant="primary" onClick={() => navigate('/product/lumixmas-pro')} className="py-2 px-6 text-sm">
                  Bestel Nu
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="md:hidden text-gray-900"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-50 bg-white transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <span className="text-2xl font-bold">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col space-y-6 flex-1">
            <button onClick={() => scrollToSection('features')} className="text-xl font-medium text-gray-900 text-left">Hoe werkt het?</button>
            <button onClick={() => scrollToSection('reviews')} className="text-xl font-medium text-gray-900 text-left">Reviews</button>
            <button onClick={() => scrollToSection('faq')} className="text-xl font-medium text-gray-900 text-left">Veelgestelde vragen</button>
          </div>
          <Button fullWidth onClick={() => { setIsMobileMenuOpen(false); navigate('/product/lumixmas-pro'); }}>
             Profiteer van 50% Korting
          </Button>
        </div>
      </div>
    </>
  );
};

export default Navbar;