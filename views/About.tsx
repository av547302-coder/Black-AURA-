import React from 'react';
import { AGENT } from '../constants';
import { Shield, TrendingUp, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen">
      {/* Brand Story Hero */}
      <section className="bg-dark-900 text-white py-24">
        <div className="container mx-auto px-6 text-center max-w-4xl">
           <h1 className="font-serif text-5xl md:text-6xl mb-8">The Art of Living</h1>
           <p className="text-xl text-gray-300 leading-relaxed font-light">
             Brick Aura was founded on a simple premise: luxury is not a price point, but an experience. 
             We traverse the globe to find properties that do more than house you—they inspire you.
           </p>
        </div>
      </section>

      {/* Stats / Trust */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
           <div className="p-6">
             <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
               <Shield className="w-8 h-8" />
             </div>
             <h3 className="font-serif text-xl mb-3">Verified Excellence</h3>
             <p className="text-gray-500 text-sm">Every property is rigorously vetted for legal, structural, and aesthetic integrity.</p>
           </div>
           <div className="p-6">
             <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
               <TrendingUp className="w-8 h-8" />
             </div>
             <h3 className="font-serif text-xl mb-3">Market Mastery</h3>
             <p className="text-gray-500 text-sm">Deep data analytics combined with local expertise to secure the best value.</p>
           </div>
           <div className="p-6">
             <div className="w-16 h-16 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gold-500">
               <Users className="w-8 h-8" />
             </div>
             <h3 className="font-serif text-xl mb-3">Global Network</h3>
             <p className="text-gray-500 text-sm">Access to exclusive off-market listings through our private partner network.</p>
           </div>
        </div>
      </section>

      {/* Agent Spotlight */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
           <div className="w-full md:w-1/2">
             <div className="relative">
                <div className="absolute top-4 left-4 w-full h-full border-2 border-gold-400/30 rounded-lg transform translate-x-4 translate-y-4" />
                <img 
                  src={AGENT.image} 
                  alt={AGENT.name} 
                  className="w-full rounded-lg shadow-xl relative z-10"
                />
             </div>
           </div>
           <div className="w-full md:w-1/2">
             <h4 className="text-gold-500 uppercase tracking-widest text-sm font-bold mb-2">Meet Your Partner</h4>
             <h2 className="font-serif text-4xl mb-6 text-dark-900">{AGENT.name}</h2>
             <p className="text-gray-600 mb-6 leading-relaxed">
               With over 15 years in the ultra-luxury market, {AGENT.name} has facilitated some of the most significant residential transactions in the last decade. Her approach combines discretion, fierce negotiation skills, and an eye for architectural brilliance.
             </p>
             <div className="space-y-2 text-dark-900 font-medium">
               <p>Role: {AGENT.role}</p>
               <p>Email: {AGENT.email}</p>
               <p>Phone: {AGENT.phone}</p>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;