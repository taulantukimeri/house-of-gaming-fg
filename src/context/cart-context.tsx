"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, Product, Toast } from "@/lib/types";

interface CartContextValue {
  cart: CartItem[];
  cartCount: number;
  cartOpen: boolean;
  toasts: Toast[];
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, qty?: number, options?: Record<string, string>) => void;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function buildInitialCart(products: Product[]): CartItem[] {
  return products.map((product) => ({ key: product.id, product, qty: 1 }));
}

export function CartProvider({
  children,
  initialCart = [],
}: {
  children: ReactNode;
  initialCart?: Product[];
}) {
  const [cart, setCart] = useState<CartItem[]>(() => buildInitialCart(initialCart));
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastIdRef = useRef(0);

  const cartCount = cart.reduce((s, it) => s + it.qty, 0);

  const addToCart = useCallback((product: Product, qty = 1, options?: Record<string, string>) => {
    const key = [product.id, ...Object.values(options ?? {})].join("|");
    setCart((c) => {
      const existing = c.find((it) => it.key === key);
      if (existing) {
        return c.map((it) =>
          it.key === key
            ? { ...it, qty: it.qty + qty }
            : it
        );
      }
      return [...c, { key, product, qty, options }];
    });

    const id = toastIdRef.current++;
    setToasts((t) => [
      ...t,
      {
        id,
        title: `${product.fullName} added to cart`,
        sub: [`${qty} × ${product.price.toFixed(2)} €`, ...Object.values(options ?? {})].join(", "),
      },
    ]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 4000);
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    if (qty <= 0) {
      setCart((c) => c.filter((it) => it.key !== key));
      return;
    }
    setCart((c) =>
      c.map((it) => (it.key === key ? { ...it, qty } : it))
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((c) => c.filter((it) => it.key !== key));
  }, []);

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      cartOpen,
      toasts,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      addToCart,
      updateQty,
      removeFromCart,
    }),
    [cart, cartCount, cartOpen, toasts, addToCart, updateQty, removeFromCart]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
