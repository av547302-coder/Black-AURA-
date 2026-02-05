import React from 'react';
import Button from '../components/ui/Button';
import { Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-dark-900 mb-6">Begin Your Journey</h1>
          <p className="text-gray-500 text-lg">
            Whether you are looking to acquire a new residence or market your current one, 
            Brick Aura ensures a seamless experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* Contact Info */}
          <div className="bg-dark-900 text-white p-12 flex flex-col justify-between relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
             
             <div>
               <h3 className="font-serif text-2xl mb-8">Contact Information</h3>
               <div className="space-y-8">
                 <div className="flex items-center gap-4">
                   <Phone className="w-6 h-6 text-gold-400" />
                   <div>
                     <p className="text-sm text-gray-400 uppercase tracking-wider">Phone</p>
                     <p className="text-lg">+1 (800) 555-0123</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                   <Mail className="w-6 h-6 text-gold-400" />
                   <div>
                     <p className="text-sm text-gray-400 uppercase tracking-wider">Email</p>
                     <p className="text-lg">inquiry@brickaura.com</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                   <Clock className="w-6 h-6 text-gold-400" />
                   <div>
                     <p className="text-sm text-gray-400 uppercase tracking-wider">Office Hours</p>
                     <p className="text-lg">Mon-Sat, 9am - 8pm EST</p>
                   </div>
                 </div>
               </div>
             </div>

             <div className="mt-12">
               <button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-3 rounded flex items-center justify-center gap-2 transition-colors font-medium">
                 <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
               </button>
             </div>
          </div>

          {/* Form */}
          <div className="p-12">
             <h3 className="font-serif text-2xl mb-6 text-dark-900">Send an Inquiry</h3>
             <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-sm font-medium text-gray-700">First Name</label>
                     <input type="text" className="w-full border-b border-gray-300 py-2 focus:border-gold-400 focus:outline-none transition-colors" placeholder="John" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-sm font-medium text-gray-700">Last Name</label>
                     <input type="text" className="w-full border-b border-gray-300 py-2 focus:border-gold-400 focus:outline-none transition-colors" placeholder="Doe" />
                   </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" className="w-full border-b border-gray-300 py-2 focus:border-gold-400 focus:outline-none transition-colors" placeholder="john@example.com" />
                </div>

                <div className="space-y-2">
                   <label className="text-sm font-medium text-gray-700">Interest</label>
                   <select className="w-full border-b border-gray-300 py-2 focus:border-gold-400 focus:outline-none transition-colors bg-white">
                      <option>Buying a Property</option>
                      <option>Selling a Property</option>
                      <option>General Inquiry</option>
                   </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Message</label>
                  <textarea rows={4} className="w-full border-b border-gray-300 py-2 focus:border-gold-400 focus:outline-none transition-colors resize-none" placeholder="I am interested in..." />
                </div>

                <Button variant="primary" className="w-full">
                  Submit Request
                </Button>
             </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;