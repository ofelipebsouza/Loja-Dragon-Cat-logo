import React from 'react';
import { ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import { ProductCardProps } from '../types';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_PREFIX } from '../constants';

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const { title, description, price, imageUrl, affiliateLink } = product;

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`${WHATSAPP_MESSAGE_PREFIX} ${title}`);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, '_blank');
  };

  const handleBuyClick = () => {
    if (onSelect) {
      onSelect(product);
    } else if (affiliateLink && affiliateLink !== '#') {
      window.open(affiliateLink, '_blank');
    } else {
      handleWhatsAppClick();
    }
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[24px] bg-[#1d1d1f] p-0 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/50">

      {/* Image Container */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-white/5 cursor-pointer"
        onClick={() => onSelect && onSelect(product)}
      >
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f] via-transparent to-transparent opacity-40" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="mb-6">
          <h3 className="mb-2 text-xl font-semibold tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">{title}</h3>
          <p className="text-[13px] leading-relaxed text-gray-400 line-clamp-2">
            {description}
          </p>
        </div>

        <div>
          <div className="mb-5 flex items-center justify-between border-t border-white/5 pt-4">
            <span className="text-sm font-medium text-gray-400">A partir de</span>
            <span className="text-xl font-semibold text-white">
              {new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(price)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Primary Button (Apple Blue) */}
            <button
              onClick={handleBuyClick}
              className="flex items-center justify-center gap-1 rounded-full bg-[#0071e3] py-2.5 text-xs font-medium text-white transition-all duration-300 hover:bg-[#0077ED] active:scale-95"
            >
              Comprar
            </button>

            {/* Secondary Button (Minimalist) */}
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center justify-center gap-1 rounded-full bg-[#2c2c2e] py-2.5 text-xs font-medium text-white transition-all duration-300 hover:bg-[#3a3a3c] active:scale-95"
            >
              <MessageCircle size={14} className="text-green-500" />
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;