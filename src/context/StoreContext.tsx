"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createCartItemKey } from "@/lib/format";
import type { CartItem, Product, ToastMessage } from "@/types";

const CART_STORAGE_KEY = "noire_cart_v1";
const WISHLIST_STORAGE_KEY = "noire_wishlist_v1";
const FREE_SHIPPING_THRESHOLD = 150;
const STANDARD_SHIPPING_FEE = 15;

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  shippingCost: number;
  total: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isAccountOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  addToCart: (product: Product, sizeLabel?: string, quantity?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openAccount: () => void;
  closeAccount: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  showToast: (message: string) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function isValidCartItem(item: unknown): item is CartItem {
  if (!item || typeof item !== "object") return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.key === "string" &&
    typeof candidate.productId === "string" &&
    typeof candidate.slug === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.sizeLabel === "string" &&
    typeof candidate.price === "number" &&
    typeof candidate.image === "string" &&
    typeof candidate.quantity === "number" &&
    candidate.quantity > 0
  );
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const hydratedRef = useRef(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed: unknown = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCart(parsed.filter(isValidCartItem));
        }
      }

      const savedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsedWishlist: unknown = JSON.parse(savedWishlist);
        if (Array.isArray(parsedWishlist)) {
          setWishlist(
            parsedWishlist.filter((id): id is string => typeof id === "string")
          );
        }
      }
    } catch {
      // Ignore malformed storage values and start cleanly
    } finally {
      hydratedRef.current = true;
    }
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlist)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product: Product, sizeLabel?: string, quantity = 1) => {
      const chosenSize =
        product.sizes.find((s) => s.label === sizeLabel) ??
        product.sizes.find((s) => s.volumeMl === product.volumeMl) ??
        product.sizes[product.sizes.length - 1];

      const resolvedSizeLabel = chosenSize?.label ?? `${product.volumeMl} ML`;
      const resolvedPrice = chosenSize?.price ?? product.price;
      const key = createCartItemKey(product.id, resolvedSizeLabel);
      const safeQty = Math.max(1, quantity);

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + safeQty }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            concentration: product.concentration,
            sizeLabel: resolvedSizeLabel,
            price: resolvedPrice,
            image: product.images[0] ?? "/images/noir-absolu.webp",
            quantity: safeQty,
          },
        ];
      });

      setIsCartOpen(true);
      showToast(`${product.name} added to your bag.`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast("Item removed from your bag.");
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(
            productName
              ? `${productName} removed from your wishlist.`
              : "Removed from your wishlist."
          );
          return prev.filter((id) => id !== productId);
        }
        showToast(
          productName
            ? `${productName} saved to your wishlist.`
            : "Saved to your wishlist."
        );
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const shippingCost = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [subtotal]);

  const total = subtotal + shippingCost;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      cartCount,
      subtotal,
      shippingCost,
      total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      freeShippingRemaining,
      isCartOpen,
      isSearchOpen,
      isAccountOpen,
      quickViewProduct,
      toasts,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openAccount: () => setIsAccountOpen(true),
      closeAccount: () => setIsAccountOpen(false),
      openQuickView: (product) => setQuickViewProduct(product),
      closeQuickView: () => setQuickViewProduct(null),
      showToast,
      dismissToast,
    }),
    [
      cart,
      wishlist,
      cartCount,
      subtotal,
      shippingCost,
      total,
      freeShippingRemaining,
      isCartOpen,
      isSearchOpen,
      isAccountOpen,
      quickViewProduct,
      toasts,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      showToast,
      dismissToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside a StoreProvider.");
  }
  return ctx;
}
