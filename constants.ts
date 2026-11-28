import { Product } from './types';

export const WHATSAPP_NUMBER = '351920588877';
export const WHATSAPP_MESSAGE_PREFIX = 'Olá, vi o catálogo na Loja Dragon e quero saber mais sobre o';

// ATENÇÃO: valores ILUSTRATIVOS (placeholders do catálogo original, em EUR).
// priceBRL/priceUSD precisam ser confirmados pelo Felipe antes de qualquer venda real.
export const PRODUCTS: Product[] = [
  // ÁUDIO
  {
    id: 1,
    title: "Dragon Pods Pro",
    description: "Cancelamento de ruído ativo, modo ambiente e graves profundos. Design ergonômico premium.",
    price: 39.90,
    priceBRL: 39.90,
    priceUSD: 7.99,
    imageUrl: "/products/p1.svg",
    affiliateLink: "#",
    category: "Áudio Profissional"
  },
  {
    id: 2,
    title: "Caixa de Som BassGo",
    description: "Som 360º com proteção IPX7 à prova d'água. Bateria para o dia todo.",
    price: 45.00,
    priceBRL: 45.00,
    priceUSD: 8.99,
    imageUrl: "/products/p2.svg",
    affiliateLink: "#",
    category: "Áudio Profissional"
  },
  {
    id: 7,
    title: "Headphone Studio Max",
    description: "Áudio de alta fidelidade com drivers de 40mm e espuma de memória.",
    price: 89.90,
    priceBRL: 89.90,
    priceUSD: 16.99,
    imageUrl: "/products/p7.svg",
    affiliateLink: "#",
    category: "Áudio Profissional"
  },
  
  // ENERGIA
  {
    id: 3,
    title: "Carregador Turbo GaN 30W",
    description: "Tecnologia GaN compacta. Carrega 50% da bateria em apenas 25 minutos.",
    price: 19.90,
    priceBRL: 19.90,
    priceUSD: 3.99,
    imageUrl: "/products/p3.svg",
    affiliateLink: "#",
    category: "Energia & Cabos"
  },
  {
    id: 4,
    title: "Power Bank MagSafe 5000mAh",
    description: "Fixação magnética forte e carregamento sem fio. Design fino e leve.",
    price: 29.90,
    priceBRL: 29.90,
    priceUSD: 5.99,
    imageUrl: "/products/p4.svg",
    affiliateLink: "#",
    category: "Energia & Cabos"
  },
  {
    id: 5,
    title: "Cabo USB-C Reforçado (2m)",
    description: "Nylon trançado de alta resistência. Suporta carregamento rápido de até 100W.",
    price: 12.50,
    priceBRL: 12.50,
    priceUSD: 2.99,
    imageUrl: "/products/p5.svg",
    affiliateLink: "#",
    category: "Energia & Cabos"
  },
  {
    id: 8,
    title: "Estação 3 em 1 Wireless",
    description: "Carregue iPhone, Watch e Pods simultaneamente. Design minimalista.",
    price: 49.90,
    priceBRL: 49.90,
    priceUSD: 9.99,
    imageUrl: "/products/p8.svg",
    affiliateLink: "#",
    category: "Energia & Cabos"
  },

  // ACESSÓRIOS
  {
    id: 6,
    title: "Suporte Veicular Magnético",
    description: "Rotação 360º e fixação segura no painel. Compatível com todos os smartphones.",
    price: 15.90,
    priceBRL: 15.90,
    priceUSD: 2.99,
    imageUrl: "/products/p6.svg",
    affiliateLink: "#",
    category: "Acessórios Essenciais"
  },
  {
    id: 9,
    title: "Smart Case Pro",
    description: "Proteção militar com acabamento soft-touch. Compatível com MagSafe.",
    price: 14.90,
    priceBRL: 14.90,
    priceUSD: 2.99,
    imageUrl: "/products/p9.svg",
    affiliateLink: "#",
    category: "Acessórios Essenciais"
  },
  {
    id: 10,
    title: "Película de Vidro 9D",
    description: "Proteção total de borda a borda. Alta transparência e sensibilidade.",
    price: 9.90,
    priceBRL: 9.90,
    priceUSD: 1.99,
    imageUrl: "/products/p10.svg",
    affiliateLink: "#",
    category: "Acessórios Essenciais"
  }
];