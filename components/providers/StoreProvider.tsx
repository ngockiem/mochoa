"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  PRODUCTS,
  SIZE_PRICE_DELTA,
  type Product,
  type ProductSize,
} from "@/lib/data";

export interface CartItem {
  key: string;
  productId: number;
  slug: string;
  name: string;
  img: string;
  style: string;
  size: ProductSize;
  unitPrice: number;
  qty: number;
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  wishlist: number[];
  hydrated: boolean;
  toast: ToastMessage | null;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  isEventModalOpen: boolean;
  eventModalDefaultType: string;
  addToCart: (product: Product, size?: ProductSize, qty?: number) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeCartItem: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number, productName?: string) => void;
  showToast: (text: string) => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  openEventModal: (defaultType?: string) => void;
  closeEventModal: () => void;
}

const CART_STORAGE_KEY = "mochoa_cart_v1";
const WISHLIST_STORAGE_KEY = "mochoa_wishlist_v1";

function buildDefaultCart(): CartItem[] {
  const ecuador = PRODUCTS.find((p) => p.id === 5);
  const lotus = PRODUCTS.find((p) => p.id === 13);
  const items: CartItem[] = [];

  if (ecuador) {
    items.push({
      key: `${ecuador.id}-Tiêu chuẩn`,
      productId: ecuador.id,
      slug: ecuador.slug,
      name: ecuador.name,
      img: ecuador.img,
      style: ecuador.style,
      size: "Tiêu chuẩn",
      unitPrice: ecuador.price,
      qty: 1,
    });
  }
  if (lotus) {
    items.push({
      key: `${lotus.id}-Tiêu chuẩn`,
      productId: lotus.id,
      slug: lotus.slug,
      name: lotus.name,
      img: lotus.img,
      style: lotus.style,
      size: "Tiêu chuẩn",
      unitPrice: lotus.price,
      qty: 1,
    });
  }
  return items;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => buildDefaultCart());
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [eventModalDefaultType, setEventModalDefaultType] = useState(
    "Hoa cưới & Không gian tiệc"
  );

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
      const savedWish = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWish) {
        const parsedWish = JSON.parse(savedWish);
        if (Array.isArray(parsedWish)) {
          setWishlist(parsedWish);
        }
      }
    } catch {
      // Ignore storage read errors in restricted environments
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlist)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [wishlist, hydrated]);

  const showToast = useCallback((text: string) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product: Product, size: ProductSize = "Tiêu chuẩn", qty = 1) => {
      const unitPrice = product.price + (SIZE_PRICE_DELTA[size] || 0);
      const itemKey = `${product.id}-${size}`;
      const img = size === "Đặc biệt" ? product.hoverImg : product.img;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === itemKey);
        if (existing) {
          return prev.map((i) =>
            i.key === itemKey ? { ...i, qty: i.qty + qty } : i
          );
        }
        return [
          ...prev,
          {
            key: itemKey,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            img,
            style: product.style,
            size,
            unitPrice,
            qty,
          },
        ];
      });

      showToast(`Đã thêm "${product.name}" (${size}) vào giỏ hoa`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeCartItem = useCallback(
    (key: string) => {
      setCart((prev) => {
        const target = prev.find((i) => i.key === key);
        if (target) {
          showToast(`Đã xóa "${target.name}" khỏi giỏ hoa`);
        }
        return prev.filter((item) => item.key !== key);
      });
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: number, productName?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (productName) showToast(`Đã bỏ lưu "${productName}"`);
          return prev.filter((id) => id !== productId);
        }
        if (productName) showToast(`Đã lưu "${productName}" vào yêu thích`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const openQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);
  const openEventModal = useCallback((defaultType?: string) => {
    if (defaultType) {
      setEventModalDefaultType(defaultType);
    }
    setIsEventModalOpen(true);
  }, []);
  const closeEventModal = useCallback(() => setIsEventModalOpen(false), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      hydrated,
      toast,
      isSearchOpen,
      quickViewProduct,
      isEventModalOpen,
      eventModalDefaultType,
      addToCart,
      updateCartQty,
      removeCartItem,
      clearCart,
      toggleWishlist,
      showToast,
      openSearch,
      closeSearch,
      openQuickView,
      closeQuickView,
      openEventModal,
      closeEventModal,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      wishlist,
      hydrated,
      toast,
      isSearchOpen,
      quickViewProduct,
      isEventModalOpen,
      eventModalDefaultType,
      addToCart,
      updateCartQty,
      removeCartItem,
      clearCart,
      toggleWishlist,
      showToast,
      openSearch,
      closeSearch,
      openQuickView,
      closeQuickView,
      openEventModal,
      closeEventModal,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
