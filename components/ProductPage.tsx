import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { PRODUCTS, WHATSAPP_MESSAGE_PREFIX, WHATSAPP_NUMBER } from '../constants';
import { formatPrice, getProduct, useCart } from '../lib/store';
import { startCheckout } from '../lib/checkout';
import ProductCard from './ProductCard';

interface ProductPageProps {
  productId: number;
}

const ProductPage: React.FC<ProductPageProps> = ({ productId }) => {
  const { currency, add, openCart, lines } = useCart();
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const product = getProduct(productId);

  useEffect(() => {
    setQty(1);
    setError(null);
    setLoading(false);
  }, [productId]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (item) => item.category === product.category && item.id !== product.id
    ).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <section className="px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-semibold text-white">
          Produto não encontrado
        </h1>
        <p className="mt-3 text-gray-400">
          O item que você procura pode ter saído do catálogo.
        </p>
        <a
          href="#/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0077ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ArrowLeft size={16} />
          Voltar ao catálogo
        </a>
      </section>
    );
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `${WHATSAPP_MESSAGE_PREFIX} ${product.title}`
  )}`;

  const handleAddToCart = () => {
    add(product.id, qty);
    openCart();
  };

  const handleBuyNow = async () => {
    if (loading) return;
    setLoading(true);
    setError(null);

    const merged = new Map<number, number>(
      lines.map((line) => [line.id, line.qty])
    );
    merged.set(
      product.id,
      Math.min(10, (merged.get(product.id) ?? 0) + qty)
    );
    const items = Array.from(merged, ([id, quantity]) => ({
      id,
      qty: quantity,
    }));

    add(product.id, qty);
    const result = await startCheckout(currency, items);

    if (result.ok === false) {
      setError(result.message);
      setLoading(false);
    }
  };

  return (
    <section className="px-4 pt-6 sm:px-6">
      <nav aria-label="Você está aqui" className="mb-6 text-xs text-gray-500">
        <a
          href="#/"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ArrowLeft size={14} />
          Catálogo
        </a>
        <span className="mx-2 text-gray-700">/</span>
        <span className="text-gray-400">{product.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="overflow-hidden rounded-[28px] border border-white/5 bg-[#1d1d1f]">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="mb-3 inline-flex w-fit rounded-full bg-blue-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-blue-300">
            {product.category}
          </span>

          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {product.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-gray-400">
            {product.description}
          </p>

          <div className="mt-8 flex items-end justify-between border-t border-white/10 pt-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Preço
              </p>
              <p className="mt-1 text-3xl font-semibold text-white">
                {formatPrice(product, currency)}
              </p>
            </div>
            <span className="text-xs text-gray-500">Valores em {currency}</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <span className="text-sm text-gray-400">Quantidade</span>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-[#1d1d1f]">
              <button
                type="button"
                onClick={() => setQty((current) => Math.max(1, current - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-full text-gray-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40"
                aria-label="Diminuir quantidade"
                disabled={qty <= 1}
              >
                <Minus size={16} />
              </button>
              <span
                className="min-w-8 text-center text-sm font-semibold text-white"
                aria-live="polite"
              >
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((current) => Math.min(10, current + 1))}
                className="flex h-10 w-10 items-center justify-center rounded-full text-gray-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40"
                aria-label="Aumentar quantidade"
                disabled={qty >= 10}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200"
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

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-2 rounded-full bg-[#0071e3] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-[#0077ed] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <ShoppingBag size={17} />
              Adicionar ao carrinho
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-6 py-3.5 text-sm font-semibold text-blue-200 transition-all hover:border-blue-400 hover:bg-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Abrindo pagamento…
                </>
              ) : (
                'Comprar agora'
              )}
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#2c2c2e] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3a3a3c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <MessageCircle size={17} className="text-green-500" />
            Falar no WhatsApp
          </a>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[11px] text-gray-500">
            <ShieldCheck size={13} className="text-gray-500" />
            Pagamento seguro via Stripe · Cartão (e Pix em reais, quando ativado)
          </p>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight text-white">
            Você também pode gostar
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export default ProductPage;
