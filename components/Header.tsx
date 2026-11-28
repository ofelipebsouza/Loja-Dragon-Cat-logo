import React, { useEffect, useState } from 'react';
import {
  Apple,
  ChevronRight,
  Menu,
  MessageCircle,
  ShoppingBag,
  X,
} from 'lucide-react';
import { Currency } from '../types';
import { useCart } from '../lib/store';
import { WHATSAPP_NUMBER } from '../constants';

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Olá, vi o catálogo na Loja Dragon e quero saber mais.'
)}`;

const CURRENCIES: Currency[] = ['BRL', 'USD'];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { currency, setCurrency, itemCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  const handleCartClick = () => {
    closeMenu();
    openCart();
  };

  const navLinks = [
    { name: 'Catálogo', href: '#/' },
    { name: 'Carrinho', href: '#/carrinho' },
  ];

  const currencySelector = (
    <div
      role="group"
      aria-label="Moeda"
      className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-0.5"
    >
      {CURRENCIES.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setCurrency(option)}
          aria-pressed={currency === option}
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
            currency === option
              ? 'bg-white text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-white/10 bg-black/70 shadow-lg backdrop-blur-xl'
            : 'border-white/0 bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <a
            href="#/"
            className="z-[60] flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            aria-label="Loja Dragon — ir para o catálogo"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg shadow-white/10 transition-transform hover:scale-105">
              <Apple size={22} fill="currentColor" />
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              Loja <span className="text-gray-400">Dragon</span>
            </span>
          </a>

          <nav className="hidden md:block" aria-label="Navegação principal">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[13px] font-normal text-gray-300 transition-colors hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-normal text-gray-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <MessageCircle size={14} className="text-green-500" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:block">{currencySelector}</div>

            <button
              type="button"
              onClick={handleCartClick}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={`Abrir carrinho${itemCount > 0 ? ` (${itemCount} ${itemCount === 1 ? 'item' : 'itens'})` : ''}`}
            >
              <ShoppingBag size={21} />
              {itemCount > 0 && (
                <span
                  className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0071e3] px-1 text-[10px] font-bold text-white ring-2 ring-black"
                  aria-hidden="true"
                >
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="group relative z-[60] flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors active:scale-95 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="absolute inset-0 scale-0 rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-100" />
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[55] flex flex-col justify-center bg-black/80 backdrop-blur-[30px] transition-all duration-500 md:hidden ${
          isMenuOpen
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-full opacity-0'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="absolute right-[-20%] top-[-20%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[400px] w-[400px] rounded-full bg-purple-600/20 blur-[100px]" />

        <nav className="relative z-10 px-8" aria-label="Menu móvel">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <li
                key={link.name}
                className="transform transition-all duration-500"
                style={{
                  transitionDelay: isMenuOpen ? `${index * 50}ms` : '0ms',
                  opacity: isMenuOpen ? 1 : 0,
                  transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="group flex items-center justify-between text-3xl font-bold tracking-tight text-gray-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {link.name}
                  <ChevronRight
                    size={24}
                    className="-translate-x-4 text-blue-500 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
            <li
              className="transform transition-all duration-500"
              style={{
                transitionDelay: isMenuOpen ? '100ms' : '0ms',
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                className="group flex items-center justify-between text-3xl font-bold tracking-tight text-gray-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                WhatsApp
                <MessageCircle size={24} className="text-green-500" />
              </a>
            </li>
          </ul>

          <div className="mt-10 flex items-center gap-3">
            <span className="text-sm text-gray-500">Moeda</span>
            {currencySelector}
          </div>
        </nav>

        <div className="absolute bottom-12 left-0 w-full px-8 text-center">
          <p className="text-sm font-medium text-gray-500">
            Loja Dragon &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </>
  );
};

export default Header;
