import { Product } from './types';

export const WHATSAPP_NUMBER = '351920588877';
export const WHATSAPP_MESSAGE_PREFIX = 'Olá, vi o catálogo na Loja Dragon e quero saber mais sobre o';

export const PRODUCTS: Product[] = [
  // ÁUDIO
  {
    id: 1,
    title: "Dragon Pods Pro",
    description: "Cancelamento de ruído ativo, modo ambiente e graves profundos. Design ergonômico premium.",
    price: 39.90,
    imageUrl: "https://placehold.co/600x400/png?text=Dragon+Pods+Pro",
    affiliateLink: "#",
    category: "Áudio Profissional"
  },
  {
    id: 2,
    title: "Caixa de Som BassGo",
    description: "Som 360º com proteção IPX7 à prova d'água. Bateria para o dia todo.",
    price: 45.00,
    imageUrl: "https://placehold.co/600x400/png?text=Speaker+BassGo",
    affiliateLink: "#",
    category: "Áudio Profissional"
  },
  {
    id: 7,
    title: "Headphone Studio Max",
    description: "Áudio de alta fidelidade com drivers de 40mm e espuma de memória.",
    price: 89.90,
    imageUrl: "https://placehold.co/600x400/png?text=Studio+Max",
    affiliateLink: "#",
    category: "Áudio Profissional"
  },
  
  // ENERGIA
  {
    id: 3,
    title: "Carregador Turbo GaN 30W",
    description: "Tecnologia GaN compacta. Carrega 50% da bateria em apenas 25 minutos.",
    price: 19.90,
    imageUrl: "https://placehold.co/600x400/png?text=Carregador+GaN",
    affiliateLink: "#",
    category: "Energia & Cabos"
  },
  {
    id: 4,
    title: "Power Bank MagSafe 5000mAh",
    description: "Fixação magnética forte e carregamento sem fio. Design fino e leve.",
    price: 29.90,
    imageUrl: "https://placehold.co/600x400/png?text=Power+Bank+MagSafe",
    affiliateLink: "#",
    category: "Energia & Cabos"
  },
  {
    id: 5,
    title: "Cabo USB-C Reforçado (2m)",
    description: "Nylon trançado de alta resistência. Suporta carregamento rápido de até 100W.",
    price: 12.50,
    imageUrl: "https://placehold.co/600x400/png?text=Cabo+USB-C+2m",
    affiliateLink: "#",
    category: "Energia & Cabos"
  },
  {
    id: 8,
    title: "Estação 3 em 1 Wireless",
    description: "Carregue iPhone, Watch e Pods simultaneamente. Design minimalista.",
    price: 49.90,
    imageUrl: "https://placehold.co/600x400/png?text=Station+3in1",
    affiliateLink: "#",
    category: "Energia & Cabos"
  },

  // ACESSÓRIOS
  {
    id: 6,
    title: "Suporte Veicular Magnético",
    description: "Rotação 360º e fixação segura no painel. Compatível com todos os smartphones.",
    price: 15.90,
    imageUrl: "https://placehold.co/600x400/png?text=Suporte+Veicular",
    affiliateLink: "#",
    category: "Acessórios Essenciais"
  },
  {
    id: 9,
    title: "Smart Case Pro",
    description: "Proteção militar com acabamento soft-touch. Compatível com MagSafe.",
    price: 14.90,
    imageUrl: "https://placehold.co/600x400/png?text=Smart+Case",
    affiliateLink: "#",
    category: "Acessórios Essenciais"
  },
  {
    id: 10,
    title: "Película de Vidro 9D",
    description: "Proteção total de borda a borda. Alta transparência e sensibilidade.",
    price: 9.90,
    imageUrl: "https://placehold.co/600x400/png?text=Pelicula+9D",
    affiliateLink: "#",
    category: "Acessórios Essenciais"
  }
];