import React from 'react';
import { MANDALI_INFO } from '../data/mandaliData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const WhatsAppFloatingButton: React.FC = () => {
  const handleOpenWhatsApp = () => {
    const text = `Jai Mata Di! I am interested in booking Shree Maa Bhadrakali Jagran Mandali. Please share availability and details.`;
    const url = `https://wa.me/${MANDALI_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <aside aria-label="WhatsApp quick chat" className="fixed bottom-6 right-6 z-40">
      {/* Icon-Only Circular WhatsApp Floating Action Button */}
      <button
        onClick={handleOpenWhatsApp}
        className="relative group w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-2xl shadow-emerald-950/90 hover:shadow-emerald-500/50 transition-all duration-300 transform hover:scale-110 active:scale-95 ring-4 ring-white/20 focus:outline-none focus:ring-4 focus:ring-emerald-400"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp with Maa Bhadrakali Mandali"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 group-hover:opacity-60 animate-ping pointer-events-none" />
        
        {/* Original WhatsApp Icon */}
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 fill-white relative z-10 transition-transform group-hover:scale-110 drop-shadow-sm" />
      </button>
    </aside>
  );
};
