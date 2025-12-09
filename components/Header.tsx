import React, { useState, useEffect } from 'react';
import { Apple, Menu, X, ChevronRight } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for header transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: "Áudio", href: "#" },
    { name: "Caixas de Som", href: "#" },
    { name: "Energia", href: "#" },
    { name: "Cabos", href: "#" },
    { name: "Acessórios", href: "#" },
  ];

  return (
    <>
      <header 
        className={`sticky top-0 z-50 border-b border-white/0 transition-all duration-300 ${
          scrolled ? 'bg-black/70 backdrop-blur-xl border-white/10 shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2 z-[60] relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg shadow-white/10 transition-transform hover:scale-105">
              <Apple size={22} fill="currentColor" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Loja <span className="text-gray-400">Dragon</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-[13px] font-normal text-gray-300 hover:text-white transition-colors hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="group relative z-[60] flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors active:scale-95 md:hidden"
            aria-label="Toggle menu"
          >
            {/* Background blob on hover */}
            <div className="absolute inset-0 scale-0 rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-100" />
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay - iOS Style Glassmorphism */}
      <div 
        className={`fixed inset-0 z-[55] flex flex-col justify-center bg-black/80 backdrop-blur-[30px] transition-all duration-500 md:hidden ${
          isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        {/* Decorative Background Glows inside Menu */}
        <div className="absolute top-[-20%] right-[-20%] h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[400px] w-[400px] rounded-full bg-purple-600/20 blur-[100px]" />

        <nav className="relative z-10 px-8">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <li 
                key={link.name} 
                className="transform transition-all duration-500"
                style={{ 
                  transitionDelay: isMenuOpen ? `${index * 50}ms` : '0ms',
                  opacity: isMenuOpen ? 1 : 0,
                  transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)'
                }}
              >
                <a 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="group flex items-center justify-between text-3xl font-bold tracking-tight text-gray-200 transition-colors hover:text-white"
                >
                  {link.name}
                  <ChevronRight size={24} className="opacity-0 transition-all -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 text-blue-500" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-12 left-0 w-full px-8 text-center">
           <p className="text-sm text-gray-500 font-medium">Loja Dragon &copy; 2024</p>
        </div>
      </div>
    </>
  );
};

export default Header;