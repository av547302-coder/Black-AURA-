import React from 'react';
import { motion } from 'framer-motion';
import { PROPERTIES, TESTIMONIALS } from '../constants';
import PropertyCard from '../components/PropertyCard';
import Button from '../components/ui/Button';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import { Page } from '../types';

interface HomeProps {
  setPage: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ setPage }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Hero" 
            className="w-full h-full object-cover animate-slow-pan"
          />
          <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center text-white">
          <motion.h1 
            {...({
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8 }
            } as any)}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-6 max-w-4xl"
          >
            Find Your Place <br /> <span className="text-gold-400 italic">In The Extraordinary</span>
          </motion.h1>
          
          <motion.p 
            {...({
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 0.2 }
            } as any)}
            className="text-lg md:text-xl text-gray-200 mb-12 max-w-xl font-light"
          >
            Curated residences for the modern connoisseur. Experience luxury living redefined by Brick Aura.
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            {...({
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 0.4 }
            } as any)}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-2 md:p-4 rounded-lg max-w-4xl w-full flex flex-col md:flex-row gap-2"
          >
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Location, neighborhood, or city" 
                className="w-full h-14 pl-12 pr-4 bg-white rounded text-dark-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>
            <div className="w-full md:w-48">
              <select className="w-full h-14 px-4 bg-white rounded text-dark-900 border-r-[16px] border-white focus:outline-none focus:ring-2 focus:ring-gold-400">
                <option>Property Type</option>
                <option>Villa</option>
                <option>Penthouse</option>
                <option>Mansion</option>
              </select>
            </div>
             <div className="w-full md:w-48">
              <select className="w-full h-14 px-4 bg-white rounded text-dark-900 border-r-[16px] border-white focus:outline-none focus:ring-2 focus:ring-gold-400">
                <option>Budget</option>
                <option>$1M - $5M</option>
                <option>$5M - $10M</option>
                <option>$10M+</option>
              </select>
            </div>
            <Button 
              className="w-full md:w-auto min-w-[120px]" 
              onClick={() => setPage('LISTINGS')}
            >
              Search
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-gold-600 font-bold uppercase tracking-widest text-sm mb-2">Exclusive Listings</h2>
              <h3 className="font-serif text-4xl text-dark-900">Featured Residences</h3>
            </div>
            <Button variant="ghost" className="hidden md:flex gap-2" onClick={() => setPage('LISTINGS')}>
              View All Properties <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROPERTIES.slice(0, 3).map(prop => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Button variant="outline" onClick={() => setPage('LISTINGS')}>View All Properties</Button>
          </div>
        </div>
      </section>

      {/* Value Proposition / About Teaser */}
      <section className="py-24 bg-dark-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gold-400/10 skew-x-12 transform translate-x-20" />
        
        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=2070&auto=format&fit=crop" 
              alt="Interior Detail" 
              className="rounded-lg shadow-2xl shadow-gold-400/20"
            />
          </div>
          <div className="space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              We Don't Just Sell Homes. <br/>
              <span className="text-gold-400">We Curate Lifestyles.</span>
            </h2>
            <p className="text-gray-400 text-lg font-light leading-relaxed">
              Brick Aura stands at the intersection of luxury and trust. With access to the world's most coveted off-market properties, our concierge-level service ensures your next move is your best move.
            </p>
            <div className="grid grid-cols-2 gap-8 py-4">
              <div>
                <span className="block text-3xl font-serif text-white mb-1">$2B+</span>
                <span className="text-gray-500 text-sm uppercase tracking-wider">Sales Volume</span>
              </div>
               <div>
                <span className="block text-3xl font-serif text-white mb-1">150+</span>
                <span className="text-gray-500 text-sm uppercase tracking-wider">Agents Worldwide</span>
              </div>
            </div>
            <Button variant="primary" onClick={() => setPage('ABOUT')}>Our Story</Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-center font-serif text-3xl md:text-4xl mb-16">Client Perspectives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-gray-50 p-8 md:p-12 rounded-xl relative group hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gold-100">
                <div className="text-gold-400 text-6xl font-serif absolute top-4 left-6 opacity-20">"</div>
                <p className="text-dark-700 italic text-lg mb-8 relative z-10 leading-relaxed">{t.quote}</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-dark-900">{t.name}</h4>
                    <span className="text-gray-500 text-xs uppercase tracking-wide">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gold-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl mb-6">Ready to find your aura?</h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Schedule a private consultation with our senior agents to discuss your specific requirements.
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="secondary" onClick={() => setPage('CONTACT')}>Contact Us</Button>
            <Button variant="outline" className="bg-white">Browse Listings</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;