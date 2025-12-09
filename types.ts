export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  affiliateLink: string;
  category: string;
}

export interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
}

export interface ProductCarouselProps {
  title: string;
  products: Product[];
  onProductSelect: (product: Product) => void;
}