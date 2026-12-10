import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { dict, type Dict, type Lang } from "./i18n";
import { getProduct, priceFor, type Product } from "./data/products";

export type ShopCategory = "all" | "bakhoor" | "perfumes" | "sprays" | "packages";

export interface CartItem {
  key: string;
  productId: string;
  sizeIndex: number;
  qty: number;
}

export interface ToastItem {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface StoreValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Dict;
  setLang: (lang: Lang) => void;

  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  addToCart: (product: Product, sizeIndex: number, qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;

  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  checkoutDone: boolean;
  orderId: string | null;
  checkout: () => void;

  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  accountOpen: boolean;
  openAccount: () => void;
  closeAccount: () => void;

  activeProduct: Product | null;
  openProduct: (product: Product) => void;
  closeProduct: () => void;

  category: ShopCategory;
  setCategory: (category: ShopCategory) => void;
  shopCategory: (category: ShopCategory) => void;

  toasts: ToastItem[];
  notify: (message: string, actionLabel?: string, onAction?: () => void) => void;
  dismissToast: (id: number) => void;

  scrollTo: (id: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

const MAX_QTY = 9;

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — keep working in memory */
  }
}

function loadCart(): CartItem[] {
  const stored = readJSON<unknown>("tc-cart", []);
  if (!Array.isArray(stored)) return [];
  return stored.filter(
    (i): i is CartItem =>
      !!i &&
      typeof i.key === "string" &&
      typeof i.productId === "string" &&
      typeof i.sizeIndex === "number" &&
      typeof i.qty === "number" &&
      i.qty > 0 &&
      !!getProduct(i.productId)
  );
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (readJSON<string>("tc-lang", "en") === "ar" ? "ar" : "en"));
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [category, setCategory] = useState<ShopCategory>("all");
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    writeJSON("tc-lang", lang);
  }, [lang]);

  useEffect(() => {
    writeJSON("tc-cart", cart);
  }, [cart]);

  const dismissToast = useCallback((id: number) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, actionLabel?: string, onAction?: () => void) => {
      const id = Date.now() + Math.random();
      setToasts((list) => [...list.slice(-2), { id, message, actionLabel, onAction }]);
      window.setTimeout(() => dismissToast(id), 3800);
    },
    [dismissToast]
  );

  const addToCart = useCallback((product: Product, sizeIndex: number, qty = 1) => {
    const key = `${product.id}:${sizeIndex}`;
    setCart((items) => {
      const existing = items.find((i) => i.key === key);
      if (existing) {
        return items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i));
      }
      return [...items, { key, productId: product.id, sizeIndex, qty: Math.min(MAX_QTY, qty) }];
    });
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((items) =>
      qty <= 0
        ? items.filter((i) => i.key !== key)
        : items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, qty) } : i))
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((items) => items.filter((i) => i.key !== key));
  }, []);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => {
    setCartOpen(false);
    setCheckoutDone(false);
    setOrderId(null);
  }, []);

  const checkout = useCallback(() => {
    setOrderId(`TC-${Math.floor(100000 + Math.random() * 900000)}`);
    setCheckoutDone(true);
    setCart([]);
  }, []);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openAccount = useCallback(() => setAccountOpen(true), []);
  const closeAccount = useCallback(() => setAccountOpen(false), []);

  const openProduct = useCallback((product: Product) => {
    setSearchOpen(false);
    setActiveProduct(product);
  }, []);
  const closeProduct = useCallback(() => setActiveProduct(null), []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, []);

  const shopCategory = useCallback(
    (next: ShopCategory) => {
      setCategory(next);
      scrollTo(next === "all" ? "shop" : `shop-${next}`);
    },
    [scrollTo]
  );

  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => {
    const p = getProduct(i.productId);
    return p ? sum + priceFor(p, i.sizeIndex) * i.qty : sum;
  }, 0);

  const value: StoreValue = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    t: dict[lang],
    setLang: setLangState,
    cart,
    cartCount,
    subtotal,
    addToCart,
    updateQty,
    removeItem,
    cartOpen,
    openCart,
    closeCart,
    checkoutDone,
    orderId,
    checkout,
    searchOpen,
    openSearch,
    closeSearch,
    accountOpen,
    openAccount,
    closeAccount,
    activeProduct,
    openProduct,
    closeProduct,
    category,
    setCategory,
    shopCategory,
    toasts,
    notify,
    dismissToast,
    scrollTo,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside <StoreProvider>");
  return value;
}

/** Locks page scrolling while an overlay is open. */
export function useLockBody(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

/** Closes an overlay with the Escape key. */
export function useEscape(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onClose]);
}
