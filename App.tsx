import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  X,
} from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Background from './components/Background';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CatalogPage from './components/CatalogPage';
import ProductPage from './components/ProductPage';
import CartPage from './components/CartPage';
import CartDrawer from './components/CartDrawer';
import { useCart } from './lib/store';

type Route =
  | { name: 'catalog' }
  | { name: 'product'; productId: number }
  | { name: 'cart' };

function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, '');
  const productMatch = path.match(/^\/produto\/(\d+)/);
  if (productMatch) {
    return { name: 'product', productId: Number(productMatch[1]) };
  }
  if (path.startsWith('/carrinho')) {
    return { name: 'cart' };
  }
  return { name: 'catalog' };
}

function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    parseRoute(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return route;
}

type Banner = { type: 'success' | 'cancel'; message: string };

const App: React.FC = () => {
  const route = useHashRoute();
  const { clear } = useCart();
  const [banner, setBanner] = useState<Banner | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const checkout = params.get('checkout');
    if (!checkout) return;

    if (checkout === 'sucesso') {
      clear();
      setBanner({
        type: 'success',
        message:
          'Pagamento concluído com sucesso! Obrigado pela compra — seu pedido está sendo processado.',
      });
    } else if (checkout === 'cancelado') {
      setBanner({
        type: 'cancel',
        message:
          'Pagamento cancelado. Seu carrinho continua salvo para quando quiser.',
      });
    }

    const url = new URL(window.location.href);
    url.search = '';
    window.history.replaceState({}, '', `${url.pathname}${url.hash}`);
  }, [clear]);

  return (
    <>
      <Background />
      <div className="relative flex min-h-screen flex-col font-sans text-white selection:bg-blue-500/30">
        <Header />

        <main className="mx-auto w-full max-w-7xl flex-1 pb-20 pt-4 lg:px-8">
          {banner && (
            <div className="px-4 pt-4 sm:px-6">
              <div
                role="status"
                className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                  banner.type === 'success'
                    ? 'border-green-500/30 bg-green-500/10 text-green-200'
                    : 'border-amber-500/30 bg-amber-500/10 text-amber-200'
                }`}
              >
                {banner.type === 'success' ? (
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                ) : (
                  <AlertTriangle size={20} className="mt-0.5 shrink-0" />
                )}
                <p className="flex-1 leading-relaxed">{banner.message}</p>
                <button
                  type="button"
                  onClick={() => setBanner(null)}
                  className="shrink-0 rounded-full p-1 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  aria-label="Fechar aviso"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          {route.name === 'catalog' && <CatalogPage />}
          {route.name === 'product' && (
            <ProductPage productId={route.productId} />
          )}
          {route.name === 'cart' && <CartPage />}
        </main>

        <FloatingWhatsApp />
        <Footer />
        <CartDrawer />
      </div>
    </>
  );
};

export default App;
