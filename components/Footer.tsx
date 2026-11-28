import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Olá, vi o catálogo na Loja Dragon e quero saber mais.'
)}`;

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-white/5 bg-black/60 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6">
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap items-center justify-center gap-6">
            <li>
              <a
                href="#/"
                className="text-xs text-gray-500 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Catálogo
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gray-500 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <MessageCircle size={13} className="text-green-500" />
                WhatsApp
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-xs text-gray-600">
          &copy; {new Date().getFullYear()} Loja Dragon
        </p>

        <p className="max-w-md text-[11px] leading-relaxed text-gray-600">
          Modo de demonstração: valores ilustrativos até a confirmação do
          catálogo.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
