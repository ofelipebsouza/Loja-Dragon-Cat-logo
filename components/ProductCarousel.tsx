import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { ProductCarouselProps } from '../types';

const ProductCarousel: React.FC<ProductCarouselProps> = ({ title, products, onProductSelect }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      // Scroll amount equals card width (roughly 300px + gap)
      const scrollAmount = 320;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (products.length === 0) return null;

  return (
    <section className="mb-12 animate-fade-in group/section">
      <div className="mb-6 flex items-end justify-between px-4 sm:px-0">
        <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {title}
        </h3>
        {/* Navigation Arrows - Hidden on Mobile (Native Swipe is better), Visible on Desktop */}
        <div className="hidden gap-2 sm:flex opacity-50 transition-opacity duration-300 group-hover/section:opacity-100">
          <button
            type="button"
            onClick={() => scroll('left')}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95 disabled:opacity-30"
            aria-label="Anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95"
            aria-label="Próximo"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="relative group/carousel">
        {/* Fade gradients to indicate scrollability on mobile */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-black via-black/30 to-transparent sm:hidden" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-black via-black/30 to-transparent" />

        <div
          ref={scrollContainerRef}
          className="no-scrollbar flex gap-5 overflow-x-auto px-4 pb-4 sm:px-0 scroll-smooth snap-x snap-mandatory touch-pan-x"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch' // Ensures smooth momentum scrolling on iOS
          }}
        >
          {products.map((product) => (
            <div key={product.id} className="min-w-[85vw] snap-center sm:min-w-[300px] md:min-w-[340px]">
              <ProductCard product={product} onSelect={onProductSelect} />
            </div>
          ))}

          {/* Filler div ensures the last item isn't flush against the viewport edge on mobile */}
          <div className="w-1 shrink-0 sm:hidden" />
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;