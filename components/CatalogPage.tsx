import React, { useMemo, useState } from 'react';
import { ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import ProductCard from './ProductCard';
import { useCart } from '../lib/store';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const SORT_LABELS: Record<SortKey, string> = {
  featured: 'Destaques',
  'price-asc': 'Menor preço',
  'price-desc': 'Maior preço',
  'name-asc': 'Nome A–Z',
};

const CatalogPage: React.FC = () => {
  const { currency } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('Todos');
  const [sort, setSort] = useState<SortKey>('featured');

  const categories = useMemo(
    () => Array.from(new Set(PRODUCTS.map((product) => product.category))),
    []
  );

  const priceOf = (product: Product) =>
    currency === 'BRL' ? product.priceBRL : product.priceUSD;

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        category === 'Todos' || product.category === category;
      const matchesSearch =
        !term ||
        product.title.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });

    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => priceOf(a) - priceOf(b));
      case 'price-desc':
        return [...list].sort((a, b) => priceOf(b) - priceOf(a));
      case 'name-asc':
        return [...list].sort((a, b) =>
          a.title.localeCompare(b.title, 'pt-BR')
        );
      default:
        return list;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, category, sort, currency]);

  const resetFilters = () => {
    setSearchTerm('');
    setCategory('Todos');
    setSort('featured');
  };

  return (
    <>
      <section className="mb-12 px-4 pt-8 text-center sm:px-6 lg:pt-12">
        <button
          type="button"
          onClick={() =>
            document
              .getElementById('catalogo')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
          className="mb-6 inline-flex items-center gap-1 rounded-full border border-white/5 bg-[#1d1d1f] px-4 py-1.5 text-[11px] font-medium text-blue-400 transition-colors hover:border-blue-500/30 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Novidades da Semana <ChevronRight size={12} />
        </button>

        <h2 className="mb-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Som Perfeito. <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-white bg-clip-text text-transparent">
            Energia Infinita.
          </span>
        </h2>
        <p className="mx-auto max-w-2xl text-lg font-normal leading-relaxed text-gray-400 sm:text-xl">
          Descubra acessórios essenciais com design premium e performance
          inigualável.
        </p>

        <div className="mt-10 flex justify-center">
          <div className="group relative w-full max-w-lg">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500 transition-colors group-focus-within:text-white">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="search"
              placeholder="Buscar fones, cabos, carregadores…"
              aria-label="Buscar produtos"
              className="block w-full rounded-full border border-gray-800 bg-[#1d1d1f]/80 py-4 pl-12 pr-4 text-white shadow-lg backdrop-blur-md transition-all placeholder:text-gray-500 focus:border-blue-500/50 focus:bg-[#1d1d1f] focus:outline-none focus:ring-4 focus:ring-blue-500/10"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>
      </section>

      <section id="catalogo" className="scroll-mt-24 px-4 sm:px-6">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
            role="group"
            aria-label="Filtrar por categoria"
          >
            {['Todos', ...categories].map((option) => {
              const active = category === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategory(option)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    active
                      ? 'border-blue-500 bg-[#0071e3] text-white'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort"
              className="flex items-center gap-2 text-xs text-gray-500"
            >
              <SlidersHorizontal size={14} />
              Ordenar
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-full border border-white/10 bg-[#1d1d1f] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/20 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            >
              {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => (
                <option key={key} value={key}>
                  {SORT_LABELS[key]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between text-xs text-gray-500">
          <span>
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1
              ? 'produto encontrado'
              : 'produtos encontrados'}
          </span>
          <span>Valores em {currency}</span>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg text-gray-400">
              Nenhum produto encontrado
              {searchTerm ? ` para “${searchTerm}”` : ''}.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-[#0071e3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </section>
    </>
  );
};

export default CatalogPage;
