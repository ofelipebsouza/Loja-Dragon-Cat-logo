import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { PRODUCTS } from '../constants';
import { CartLine, Currency, Product } from '../types';

const CART_KEY = 'dragon-cart';
const CURRENCY_KEY = 'dragon-currency';
const MAX_QTY = 10;

export const CURRENCY_LOCALES: Record<Currency, string> = {
  BRL: 'pt-BR',
  USD: 'en-US',
};

export function formatAmount(value: number, currency: Currency): string {
  return new Intl.NumberFormat(CURRENCY_LOCALES[currency], {
    style: 'currency',
    currency,
  }).format(value);
}

export function formatPrice(
  product: Pick<Product, 'priceBRL' | 'priceUSD'>,
  currency: Currency
): string {
  return formatAmount(
    currency === 'BRL' ? product.priceBRL : product.priceUSD,
    currency
  );
}

export function getProduct(id: number): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

const BRAZIL_TIME_ZONES = [
  'America/Sao_Paulo', 'America/Bahia', 'America/Fortaleza', 'America/Recife', 'America/Belem',
  'America/Manaus', 'America/Cuiaba', 'America/Campo_Grande', 'America/Porto_Velho',
  'America/Rio_Branco', 'America/Boa_Vista', 'America/Maceio', 'America/Araguaina',
  'America/Santarem', 'America/Noronha', 'America/Eirunepe',
];

function detectCurrency(): Currency {
  try {
    const language = navigator.language?.toLowerCase() ?? '';
    if (language.startsWith('pt-br')) return 'BRL';

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
    if (BRAZIL_TIME_ZONES.includes(timeZone)) return 'BRL';
  } catch {
    // Ignora ambientes sem navigator/Intl e usa o padrão USD.
  }
  return 'USD';
}

function loadCurrency(): Currency {
  try {
    const stored = localStorage.getItem(CURRENCY_KEY);
    if (stored === 'BRL' || stored === 'USD') return stored;
  } catch {
    // localStorage indisponível: segue com a detecção.
  }
  return detectCurrency();
}

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const merged = new Map<number, number>();
    for (const item of parsed) {
      const id = Number((item as CartLine)?.id);
      const qty = Math.floor(Number((item as CartLine)?.qty));
      if (!getProduct(id) || !Number.isFinite(qty) || qty <= 0) continue;
      merged.set(id, Math.min(MAX_QTY, (merged.get(id) ?? 0) + qty));
    }

    return Array.from(merged, ([id, qty]) => ({ id, qty }));
  } catch {
    return [];
  }
}

interface StoreContextValue {
  lines: CartLine[];
  add: (id: number, qty?: number) => void;
  remove: (id: number) => void;
  setQty: (id: number, qty: number) => void;
  clear: () => void;
  itemCount: number;
  subtotal: number;
  subtotalFor: (currency: Currency) => number;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lines, setLines] = useState<CartLine[]>(loadCart);
  const [currency, setCurrencyState] = useState<Currency>(loadCurrency);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {
      // Persistência é opcional; o carrinho segue em memória.
    }
  }, [lines]);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_KEY, currency);
    } catch {
      // Persistência é opcional.
    }
  }, [currency]);

  const add = useCallback((id: number, qty = 1) => {
    if (!getProduct(id)) return;
    const amount = Math.max(1, Math.floor(qty));

    setLines((current) => {
      const existing = current.find((line) => line.id === id);
      if (!existing) {
        return [...current, { id, qty: Math.min(MAX_QTY, amount) }];
      }
      return current.map((line) =>
        line.id === id
          ? { ...line, qty: Math.min(MAX_QTY, line.qty + amount) }
          : line
      );
    });
  }, []);

  const remove = useCallback((id: number) => {
    setLines((current) => current.filter((line) => line.id !== id));
  }, []);

  const setQty = useCallback((id: number, qty: number) => {
    const nextQty = Math.floor(qty);
    setLines((current) => {
      if (nextQty <= 0) return current.filter((line) => line.id !== id);
      return current.map((line) =>
        line.id === id
          ? { ...line, qty: Math.min(MAX_QTY, nextQty) }
          : line
      );
    });
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const setCurrency = useCallback((next: Currency) => {
    setCurrencyState(next);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const subtotalFor = useCallback(
    (target: Currency) =>
      lines.reduce((total, line) => {
        const product = getProduct(line.id);
        if (!product) return total;
        const price =
          target === 'BRL' ? product.priceBRL : product.priceUSD;
        return total + price * line.qty;
      }, 0),
    [lines]
  );

  const itemCount = useMemo(
    () => lines.reduce((total, line) => total + line.qty, 0),
    [lines]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      lines,
      add,
      remove,
      setQty,
      clear,
      itemCount,
      subtotal: subtotalFor(currency),
      subtotalFor,
      currency,
      setCurrency,
      isCartOpen,
      openCart,
      closeCart,
    }),
    [
      lines,
      add,
      remove,
      setQty,
      clear,
      itemCount,
      subtotalFor,
      currency,
      setCurrency,
      isCartOpen,
      openCart,
      closeCart,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

export function useCart(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useCart precisa ser usado dentro de <CartProvider>.');
  }
  return context;
}
