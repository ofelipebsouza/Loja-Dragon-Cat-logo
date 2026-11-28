import React from 'react';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import CartContents from './CartContents';
import { useCart } from '../lib/store';

const CartPage: React.FC = () => {
  const { itemCount } = useCart();

  return (
    <section className="px-4 pt-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-semibold tracking-tight text-white">
            <ShoppingBag size={26} className="text-blue-400" />
            Seu carrinho
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            {itemCount === 0
              ? 'Nenhum item por aqui ainda.'
              : `${itemCount} ${itemCount === 1 ? 'item' : 'itens'} no carrinho`}
          </p>
        </div>

        <a
          href="#/"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-200 transition-colors hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ArrowLeft size={16} />
          Continuar comprando
        </a>
      </div>

      <div className="mx-auto max-w-2xl overflow-hidden rounded-[24px] border border-white/10 bg-[#1d1d1f]">
        <CartContents />
      </div>
    </section>
  );
};

export default CartPage;
