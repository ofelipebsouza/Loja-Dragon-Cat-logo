import React, { useState, useMemo } from 'react';
import { PRODUCTS } from './constants';
import ProductCard from './components/ProductCard';
import ProductCarousel from './components/ProductCarousel';
import Header from './components/Header';
import Background from './components/Background';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ProductDetailsModal from './components/ProductDetailsModal';
import { Search, ChevronRight } from 'lucide-react';
import { Product } from './types';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Group products by category
  const categories = useMemo(() => {
    const groups: { [key: string]: typeof PRODUCTS } = {};
    PRODUCTS.forEach(product => {
      if (!groups[product.category]) {
        groups[product.category] = [];
      }
      groups[product.category].push(product);
    });
    return groups;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <>
      <Background />
      <div className="relative min-h-screen text-white font-sans selection:bg-blue-500/30">
        <Header />

        <main className="mx-auto max-w-7xl pb-20 pt-10 lg:px-8">

          {/* Hero Section */}
          <div className="mb-16 px-4 text-center sm:px-6">
            <a href="#" className="mb-6 inline-flex items-center gap-1 rounded-full bg-[#1d1d1f] px-4 py-1.5 text-[11px] font-medium text-blue-400 hover:text-blue-300 transition-colors border border-white/5 hover:border-blue-500/30">
              Novidades da Semana <ChevronRight size={12} />
            </a>
            <h2 className="mb-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Som Perfeito. <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-white">Energia Infinita.</span>
            </h2>
            <p className="mx-auto max-w-2xl text-xl font-normal text-gray-400 leading-relaxed">
              Descubra acessórios essenciais com design premium e performance inigualável.
            </p>

            {/* Search Bar */}
            <div className="mt-10 flex justify-center">
              <div className="relative w-full max-w-lg group">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500 group-focus-within:text-white transition-colors">
                  <Search className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  placeholder="Buscar fones, cabos, carregadores..."
                  className="block w-full rounded-full border border-gray-800 bg-[#1d1d1f]/80 py-4 pl-12 pr-4 text-white placeholder-gray-500 backdrop-blur-md transition-all focus:border-blue-500/50 focus:bg-[#1d1d1f] focus:outline-none focus:ring-4 focus:ring-blue-500/10 shadow-lg"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Conditional Rendering: Search Results OR Category Sections */}
          {searchTerm ? (
            <div className="px-4 sm:px-6">
              <h3 className="mb-8 text-2xl font-bold text-white">Resultados da busca</h3>
              {filteredProducts.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={setSelectedProduct}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-20 text-center">
                  <p className="text-xl text-gray-500">Nenhum produto encontrado para "{searchTerm}".</p>
                  <button
                    onClick={() => setSearchTerm('')}
                    className="mt-4 text-blue-500 hover:text-blue-400 hover:underline font-medium"
                  >
                    Limpar busca
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {Object.entries(categories).map(([categoryName, categoryProducts]) => (
                <ProductCarousel
                  key={categoryName}
                  title={categoryName}
                  products={categoryProducts}
                  onProductSelect={setSelectedProduct}
                />
              ))}
            </div>
          )}

        </main>

        {/* Floating Action Button */}
        <FloatingWhatsApp />

        {/* Footer */}
        <footer className="border-t border-white/5 bg-black py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <div className="mb-8 flex flex-wrap justify-center gap-6">
              <a href="#" className="text-xs text-gray-500 hover:text-white">Envio e Entregas</a>
              <a href="#" className="text-xs text-gray-500 hover:text-white">Trocas e Devoluções</a>
              <a href="#" className="text-xs text-gray-500 hover:text-white">Garantia Dragon</a>
              <a href="#" className="text-xs text-gray-500 hover:text-white">Contato</a>
            </div>
            <p className="text-xs text-gray-600">&copy; 2024 Loja Dragon. Todos os direitos reservados.</p>
          </div>
        </footer>
        {selectedProduct && (
          <ProductDetailsModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </div>
    </>
  );
};

export default App;