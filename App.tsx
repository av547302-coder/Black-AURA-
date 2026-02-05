import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Home from './views/Home';
import Listings from './views/Listings';
import About from './views/About';
import Contact from './views/Contact';
import Footer from './components/Footer';
import Button from './components/ui/Button';
import ConciergeChat from './components/ConciergeChat';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('HOME');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navClass = `fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    scrolled || currentPage !== 'HOME'
      ? 'bg-white shadow-md py-4 text-dark-900'
      : 'bg-transparent py-6 text-white'
  }`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={navClass}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div 
            className="cursor-pointer flex items-center gap-2" 
            onClick={() => navigate('HOME')}
          >
            <div className={`w-8 h-8 border-2 flex items-center justify-center font-serif font-bold text-xl ${
              scrolled || currentPage !== 'HOME' ? 'border-gold-400 text-gold-400' : 'border-white text-white'
            }`}>
              B
            </div>
            <span className={`font-serif tracking-widest font-bold text-lg ${
               scrolled || currentPage !== 'HOME' ? 'text-dark-900' : 'text-white'
            }`}>
              BRICK AURA
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {(['HOME', 'LISTINGS', 'ABOUT', 'CONTACT'] as Page[]).map((page) => (
              <button
                key={page}
                onClick={() => navigate(page)}
                className={`text-sm font-medium tracking-wide uppercase hover:text-gold-400 transition-colors ${
                  currentPage === page ? 'text-gold-400' : ''
                }`}
              >
                {page}
              </button>
            ))}
            <Button 
              variant={scrolled || currentPage !== 'HOME' ? 'primary' : 'outline'}
              className={!(scrolled || currentPage !== 'HOME') ? 'border-white text-white hover:bg-white hover:text-dark-900' : ''}
              size="sm"
              onClick={() => navigate('CONTACT')}
            >
              Book Viewing
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 flex flex-col gap-4 border-t md:hidden">
             {(['HOME', 'LISTINGS', 'ABOUT', 'CONTACT'] as Page[]).map((page) => (
              <button
                key={page}
                onClick={() => navigate(page)}
                className="text-left text-dark-900 font-medium py-2 border-b border-gray-100"
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {currentPage === 'HOME' && <Home setPage={navigate} />}
        {currentPage === 'LISTINGS' && <Listings />}
        {currentPage === 'ABOUT' && <About />}
        {currentPage === 'CONTACT' && <Contact />}
      </main>

      {/* AI Concierge */}
      <ConciergeChat />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;