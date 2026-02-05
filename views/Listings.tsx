import React, { useState } from 'react';
import { PROPERTIES } from '../constants';
import PropertyCard from '../components/PropertyCard';
import { SlidersHorizontal, Map, Grid } from 'lucide-react';
import Button from '../components/ui/Button';

const Listings: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      {/* Header & Filter Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-20 z-30 shadow-sm">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h1 className="font-serif text-3xl text-dark-900">Luxury Collection</h1>
            
            <div className="flex gap-2 text-sm text-gray-500">
              <span>{PROPERTIES.length} Residences Found</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col lg:flex-row gap-4">
             {/* Filter Inputs (Mock) */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                <select className="bg-gray-50 border border-gray-200 rounded px-4 py-2 text-sm focus:outline-none focus:border-gold-400">
                  <option>Price Range</option>
                  <option>$1M - $5M</option>
                  <option>$5M+</option>
                </select>
                <select className="bg-gray-50 border border-gray-200 rounded px-4 py-2 text-sm focus:outline-none focus:border-gold-400">
                  <option>Location</option>
                  <option>New York</option>
                  <option>California</option>
                  <option>London</option>
                </select>
                <select className="bg-gray-50 border border-gray-200 rounded px-4 py-2 text-sm focus:outline-none focus:border-gold-400">
                  <option>Type</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                </select>
                 <select className="bg-gray-50 border border-gray-200 rounded px-4 py-2 text-sm focus:outline-none focus:border-gold-400">
                  <option>Beds</option>
                  <option>3+</option>
                  <option>5+</option>
                </select>
             </div>
             
             <div className="flex gap-2">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded border ${viewMode === 'grid' ? 'bg-dark-900 text-white border-dark-900' : 'bg-white text-gray-500 border-gray-200'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                 <button 
                  onClick={() => setViewMode('map')}
                  className={`p-2 rounded border ${viewMode === 'map' ? 'bg-dark-900 text-white border-dark-900' : 'bg-white text-gray-500 border-gray-200'}`}
                >
                  <Map className="w-5 h-5" />
                </button>
             </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROPERTIES.map(prop => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        ) : (
          <div className="h-[600px] bg-gray-200 rounded-lg flex items-center justify-center border border-gray-300 relative overflow-hidden">
             {/* Mock Map UI */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png')] opacity-20 bg-cover bg-center" />
             <div className="text-center z-10">
               <Map className="w-12 h-12 text-gold-600 mx-auto mb-4" />
               <h3 className="text-xl font-serif text-dark-900">Map Integration</h3>
               <p className="text-gray-500 mt-2">Interactive map view would be integrated here via Google Maps API.</p>
             </div>
             {/* Mock Pins */}
             <div className="absolute top-1/3 left-1/4 bg-dark-900 text-white text-xs px-2 py-1 rounded shadow-lg">$12.5M</div>
             <div className="absolute top-1/2 left-1/2 bg-dark-900 text-white text-xs px-2 py-1 rounded shadow-lg">$8.9M</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;