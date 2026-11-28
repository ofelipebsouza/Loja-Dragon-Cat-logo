import React, { useState } from 'react';
import {
  ArrowRight,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  formatAmount,
  formatPrice,
  getProduct,
  useCart,
} from '../lib/store';
import { startCheckout } from '../lib/checkout';
import { WHATSAPP_MESSAGE_PREFIX, WHATSAPP_NUMBER } from '../constants';

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  `${WHATSAPP_MESSAGE_PREFIX} meu pedido`
)}`;

interface CartContentsProps {
  onNavigate?: () => void;
}

const CartContents: React.FC<CartContentsProps> = ({ onNavigate }) => {
  const { lines, currency, setQty, remove, clear, subtotal, itemCount } =
    useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    if (loading || lines.length === 0) return;
    setLoading(true);
    setError(null);

    const result = await startCheckout(currency, lines);

    if (result.ok === false) {
      setError(result.message);
      setLoading(false);
    }
  };

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 px-6 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 text-gray-400">
          <ShoppingBag size={28} />
        </div>
        <div>
          <p className="text-lg font-semibold text-white">Seu carrinho está vazio</p>
          <p className="mt-2 text-sm text-gray-400">
            Explore o catálogo e encontre acessórios com design premium.
          </p>
        </div>
        <a
          href="#/"
          onClick={onNavigate}
          className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0077ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d1d1f]"
        >
          Explorar catálogo
          <ArrowRight size={16} />
        </a>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
        {lines.map((line) => {
          const product = getProduct(line.id);
          if (!product) return null;

          return (
            <li
              key={line.id}
              className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-3"
            >
              <a
                href={`#/produto/${product.id}`}
                onClick={onNavigate}
                className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label={`Ver detalhes de ${product.title}`}
              >
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </a>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <a
                      href={`#/produto/${product.id}`}
                      onClick={onNavigate}
                      className="block truncate text-sm font-semibold text-white transition-colors hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      {product.title}
                    </a>
                    <p className="mt-0.5 text-xs text-gray-500">{product.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line.id)}
                    className="shrink-0 rounded-full p-1.5 text-gray-500 transition-colors hover:bg-white/5 hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    aria-label={`Remover ${product.title} do carrinho`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center rounded-full border border-white/10 bg-black/30">
                    <button
                      type="button"
                      onClick={() => setQty(line.id, line.qty - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-gray-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      aria-label={`Diminuir quantidade de ${product.title}`}
                    >
                      <Minus size={14} />
                    </button>
                    <span
                      className="min-w-7 text-center text-sm font-medium text-white"
                      aria-label={`Quantidade: ${line.qty}`}
                    >
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(line.id, line.qty + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-gray-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40"
                      aria-label={`Aumentar quantidade de ${product.title}`}
                      disabled={line.qty >= 10}
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <span className="text-sm font-semibold text-white">
                    {formatPrice(product, currency)}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-white/10 bg-[#161618] px-5 py-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-gray-400">
            Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
          </span>
          <span className="text-xl font-semibold text-white">
            {formatAmount(subtotal, currency)}
          </span>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200"
          >
            <p>{error}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 font-medium text-amber-100 underline underline-offset-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <MessageCircle size={14} />
              Falar no WhatsApp
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={handleCheckout}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0071e3] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-[#0077ed] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161618]"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Redirecionando para o pagamento…
            </>
          ) : (
            <>
              <ShieldCheck size={18} />
              Finalizar compra com Stripe
            </>
          )}
        </button>

        <p className="mt-3 text-center text-[11px] leading-relaxed text-gray-500">
          Pagamento seguro via Stripe · Cartão (e Pix em reais, quando ativado)
        </p>

        <button
          type="button"
          onClick={clear}
          className="mt-3 w-full text-center text-[11px] text-gray-500 underline underline-offset-2 transition-colors hover:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Limpar carrinho
        </button>
      </div>
    </div>
  );
};

export default CartContents;
