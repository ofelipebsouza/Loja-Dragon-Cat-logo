import React from 'react';
import { ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';
import { ProductCardProps } from '../types';
import { WHATSAPP_MESSAGE_PREFIX, WHATSAPP_NUMBER } from '../constants';
import { formatPrice, useCart } from '../lib/store';

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currency, add, openCart } = useCart();
  const { id, title, description, category, imageUrl } = product;

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(`${WHATSAPP_MESSAGE_PREFIX} ${title}`);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleAddToCart = () => {
    add(id);
    openCart();
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[24px] bg-[#1d1d1f] transition-all duration-500 hover:shadow-2xl hover:shadow-black/50">
      <a
        href={`#/produto/${id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
        aria-label={`Ver detalhes de ${title}`}
      >
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1f] via-transparent to-transparent opacity-40" />
        <span className="absolute left-4 top-4 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-gray-200 backdrop-blur-md">
          {category}
        </span>
      </a>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="mb-5">
          <h3 className="mb-2 text-lg font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-blue-400">
            <a
              href={`#/produto/${id}`}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {title}
            </a>
          </h3>
          <p className="line-clamp-2 text-[13px] leading-relaxed text-gray-400">
            {description}
          </p>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between border-t border-white/5 pt-4">
            <span className="text-xs font-medium text-gray-500">Preço</span>
            <span className="text-xl font-semibold text-white">
              {formatPrice(product, currency)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0071e3] py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#0077ed] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d1d1f]"
          >
            <ShoppingBag size={14} />
            Adicionar ao carrinho
          </button>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <a
              href={`#/produto/${id}`}
              className="flex items-center justify-center gap-1 rounded-full bg-white/5 py-2 text-[11px] font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Ver detalhes
              <ArrowRight size={12} />
            </a>

            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="flex items-center justify-center gap-1 rounded-full bg-[#2c2c2e] py-2 text-[11px] font-medium text-white transition-all duration-300 hover:bg-[#3a3a3c] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={`Falar no WhatsApp sobre ${title}`}
            >
              <MessageCircle size={13} className="text-green-500" />
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
