import React, { useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '../lib/store';
import CartContents from './CartContents';

const CartDrawer: React.FC = () => {
  const { isCartOpen, closeCart, itemCount } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-[70] ${isCartOpen ? '' : 'pointer-events-none'}`}
      aria-hidden={!isCartOpen}
    >
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={closeCart}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#1d1d1f] shadow-2xl ring-1 ring-white/10 transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2
            id="cart-drawer-title"
            className="flex items-center gap-2 text-lg font-semibold text-white"
          >
            <ShoppingBag size={20} className="text-blue-400" />
            Seu carrinho
            {itemCount > 0 && (
              <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-xs font-medium text-blue-300">
                {itemCount}
              </span>
            )}
          </h2>

          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-gray-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Fechar carrinho"
          >
            <X size={18} />
          </button>
        </header>

        <div className="min-h-0 flex-1">
          <CartContents onNavigate={closeCart} />
        </div>
      </aside>
    </div>
  );
};

export default CartDrawer;
