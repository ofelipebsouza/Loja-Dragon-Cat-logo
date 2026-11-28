import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const FloatingWhatsApp: React.FC = () => {
  const handleClick = () => {
    const message = encodeURIComponent(
      'Olá, vi o catálogo na Loja Dragon e quero saber mais.'
    );
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a] active:scale-95 group"
      aria-label="Fale conosco no WhatsApp"
    >
      {/* Ping animation effect */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-20 duration-1000 group-hover:duration-700"></span>
      
      <MessageCircle size={28} fill="currentColor" className="relative z-10" />
    </button>
  );
};

export default FloatingWhatsApp;