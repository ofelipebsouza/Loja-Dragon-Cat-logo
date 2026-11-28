export interface Product {
  id: number;
  title: string;
  description: string;
  /** preço legado do catálogo (EUR, placeholder) */
  price: number;
  /** preço em reais (placeholder até confirmação) */
  priceBRL: number;
  /** preço em dólares (placeholder até confirmação) */
  priceUSD: number;
  imageUrl: string;
  affiliateLink: string;
  category: string;
}

export interface ProductCardProps {
  product: Product;
  /** Mantido para compatibilidade com o carrossel; a navegação usa a rota #/produto/:id. */
  onSelect?: (product: Product) => void;
}

export interface ProductCarouselProps {
  title: string;
  products: Product[];
  onProductSelect: (product: Product) => void;
}

export type Currency = 'BRL' | 'USD';

export interface CartLine {
  id: number;
  qty: number;
}
