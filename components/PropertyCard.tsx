import React, { useState } from 'react';
import { Property } from '../types';
import { MapPin, Bed, Bath, Move, ImageOff } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './ui/Button';

interface PropertyCardProps {
  property: Property;
  onViewDetails?: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onViewDetails }) => {
  const [imgError, setImgError] = useState(false);

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

  const motionProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true }
  } as any;

  return (
    <motion.div 
      {...motionProps}
      className="group relative bg-white w-full overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
      onClick={() => onViewDetails && onViewDetails(property.id)}
    >
      {/* Image Container */}
      <div className="relative h-[400px] overflow-hidden bg-gray-100">
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500 z-10" />
        
        {!imgError ? (
          <img 
            src={property.imageUrl} 
            alt={property.title} 
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-400">
             <ImageOff className="w-12 h-12 mb-3 opacity-50" />
             <span className="font-serif text-sm tracking-widest uppercase">Image Unavailable</span>
          </div>
        )}
        
        {/* Badges */}
        <div className="absolute top-4 left-4 z-20 flex gap-2">
          <span className="bg-white/90 backdrop-blur-md text-dark-900 text-xs font-bold px-3 py-1 uppercase tracking-wider shadow-sm">
            {property.type}
          </span>
          {property.isFeatured && (
            <span className="bg-gold-400 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider shadow-sm">
              Featured
            </span>
          )}
        </div>

        {/* Hover Action */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/20 backdrop-blur-[2px]">
           <Button variant="primary" className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
             View Residence
           </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 bg-white relative z-30 transform group-hover:-translate-y-2 transition-transform duration-500">
        <div className="flex justify-between items-start mb-4">
          <div>
             <h3 className="font-serif text-2xl text-dark-900 mb-1 group-hover:text-gold-600 transition-colors">
              {property.title}
            </h3>
            <div className="flex items-center text-gray-500 text-sm">
              <MapPin className="w-4 h-4 mr-1 text-gold-400" />
              {property.location}
            </div>
          </div>
          <p className="font-serif text-xl text-dark-900 font-medium">
            {formatter.format(property.price)}
          </p>
        </div>

        <div className="h-px w-full bg-gray-100 my-4 group-hover:bg-gold-200 transition-colors" />

        <div className="flex justify-between text-gray-600 text-sm">
          <div className="flex items-center gap-2">
            <Bed className="w-4 h-4 text-gold-400" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="w-4 h-4 text-gold-400" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2">
            <Move className="w-4 h-4 text-gold-400" />
            <span>{property.sqft.toLocaleString()} Sq Ft</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;