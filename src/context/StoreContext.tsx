"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { INITIAL_COUPONS, INITIAL_PRODUCTS, DEMO_REVIEWS } from "@/data/catalog";
import type {
  Address,
  CartItem,
  Coupon,
  CustomerUser,
  DemoReview,
  GoldPurity,
  Order,
  Product,
} from "@/types";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: "success" | "info" | "error";
}

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  orders: Order[];
  coupons: Coupon[];
  reviews: DemoReview[];
  subscribers: string[];
  user: CustomerUser | null;
  cartDrawerOpen: boolean;
  searchOpen: boolean;
  toasts: ToastMessage[];
  appliedCoupon: Coupon | null;

  setCartDrawerOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  showToast: (title: string, description?: string, type?: ToastMessage["type"]) => void;
  dismissToast: (id: string) => void;

  addToCart: (
    productId: string,
    options?: {
      quantity?: number;
      selectedColor?: string;
      selectedPurity?: GoldPurity;
      selectedSize?: string;
      openDrawer?: boolean;
    }
  ) => void;
  updateCartQty: (index: number, quantity: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  toggleWishlist: (productId: string) => void;
  addRecentlyViewed: (productId: string) => void;

  loginDemo: (email: string, name?: string, role?: "customer" | "admin") => void;
  registerDemo: (name: string, email: string, phone: string) => void;
  logout: () => void;
  addAddress: (address: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;

  createOrder: (order: Omit<Order, "id" | "orderNumber" | "createdAt">) => Order;
  updateOrderStatus: (orderId: string, status: Order["status"], trackingNumber?: string) => void;

  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;

  addCoupon: (coupon: Coupon) => void;
  toggleCoupon: (code: string) => void;
  toggleReviewApproval: (reviewId: string) => void;
  subscribeNewsletter: (email: string) => { success: boolean; message: string };

  getCartTotals: () => {
    subtotal: number;
    discount: number;
    tax: number;
    shipping: number;
    total: number;
    itemCount: number;
  };
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  cart: "elara_cart_v1",
  wishlist: "elara_wishlist_v1",
  recent: "elara_recent_v1",
  orders: "elara_orders_v1",
  products: "elara_products_v1",
  user: "elara_user_v1",
  coupons: "elara_coupons_v1",
  reviews: "elara_reviews_v1",
  subscribers: "elara_subscribers_v1",
};

const SAMPLE_ORDERS: Order[] = [
  {
    id: "ord-demo-1001",
    orderNumber: "ELR-2026-1042",
    customerName: "Ananya Deshmukh",
    customerEmail: "ananya.demo@maisonelara.in",
    customerPhone: "+91 98200 11223",
    shippingAddress: {
      fullName: "Ananya Deshmukh",
      phone: "+91 98200 11223",
      line1: "14B, Altamount Road",
      line2: "Cumballa Hill",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400026",
      country: "India",
    },
    items: [
      {
        productId: "prod-05",
        name: "Solstice Oval Solitaire Pendant",
        sku: "ELR-PD-501",
        image: "/images/pendants.jpg",
        priceInr: 46500,
        quantity: 1,
        selectedColor: "Yellow Gold",
        selectedPurity: "18K",
      },
    ],
    subtotalInr: 46500,
    discountInr: 0,
    taxInr: 1395,
    shippingInr: 0,
    totalInr: 47895,
    paymentMethod: "Razorpay (Pending Integration)",
    paymentStatus: "Demo Draft",
    status: "Shipped",
    trackingNumber: "ELR-IND-994821",
    createdAt: "2026-12-14",
  },
  {
    id: "ord-demo-1002",
    orderNumber: "ELR-2026-1049",
    customerName: "Rohan Kapoor",
    customerEmail: "rohan.demo@maisonelara.in",
    customerPhone: "+91 98111 44556",
    shippingAddress: {
      fullName: "Rohan Kapoor",
      phone: "+91 98111 44556",
      line1: "22, Prithviraj Road",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110011",
      country: "India",
    },
    items: [
      {
        productId: "prod-01",
        name: "Céleste Emerald Solitaire Ring",
        sku: "ELR-RG-101",
        image: "/images/rings.jpg",
        priceInr: 185000,
        quantity: 1,
        selectedColor: "Yellow Gold",
        selectedPurity: "18K",
        selectedSize: "10",
      },
    ],
    subtotalInr: 185000,
    discountInr: 18500,
    taxInr: 4995,
    shippingInr: 0,
    totalInr: 171495,
    couponCode: "ELARA10",
    paymentMethod: "Razorpay (Pending Integration)",
    paymentStatus: "Demo Draft",
    status: "Crafting",
    createdAt: "2026-12-19",
  },
];

function safeLoad<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [reviews, setReviews] = useState<DemoReview[]>(DEMO_REVIEWS);
  const [subscribers, setSubscribers] = useState<string[]>(["collector@maisonelara.in"]);
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    setProducts(safeLoad<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS));
    setCart(safeLoad<CartItem[]>(STORAGE_KEYS.cart, []));
    setWishlist(safeLoad<string[]>(STORAGE_KEYS.wishlist, []));
    setRecentlyViewed(safeLoad<string[]>(STORAGE_KEYS.recent, []));
    setOrders(safeLoad<Order[]>(STORAGE_KEYS.orders, SAMPLE_ORDERS));
    setCoupons(safeLoad<Coupon[]>(STORAGE_KEYS.coupons, INITIAL_COUPONS));
    setReviews(safeLoad<DemoReview[]>(STORAGE_KEYS.reviews, DEMO_REVIEWS));
    setSubscribers(safeLoad<string[]>(STORAGE_KEYS.subscribers, ["collector@maisonelara.in"]));
    setUser(safeLoad<CustomerUser | null>(STORAGE_KEYS.user, null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewed));
  }, [recentlyViewed, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.coupons, JSON.stringify(coupons));
  }, [coupons, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.subscribers, JSON.stringify(subscribers));
  }, [subscribers, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (user) {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
  }, [user, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, description?: string, type: ToastMessage["type"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, description, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const addToCart = useCallback(
    (
      productId: string,
      options?: {
        quantity?: number;
        selectedColor?: string;
        selectedPurity?: GoldPurity;
        selectedSize?: string;
        openDrawer?: boolean;
      }
    ) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;

      const qty = options?.quantity ?? 1;
      const color = options?.selectedColor ?? product.metal.color;
      const purity = options?.selectedPurity ?? product.metal.purity;
      const size = options?.selectedSize ?? product.ringSizes?.[2];

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (i) =>
            i.productId === productId &&
            i.selectedColor === color &&
            i.selectedPurity === purity &&
            i.selectedSize === size
        );
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + qty,
          };
          return next;
        }
        return [
          ...prev,
          {
            productId,
            quantity: qty,
            selectedColor: color,
            selectedPurity: purity,
            selectedSize: size,
          },
        ];
      });

      showToast("Added to Shopping Bag", product.name, "success");
      if (options?.openDrawer !== false) {
        setCartDrawerOpen(true);
      }
    },
    [products, showToast]
  );

  const updateCartQty = useCallback((index: number, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((_, idx) => idx !== index);
      }
      const next = [...prev];
      if (next[index]) next[index] = { ...next[index], quantity };
      return next;
    });
  }, []);

  const removeFromCart = useCallback(
    (index: number) => {
      setCart((prev) => prev.filter((_, idx) => idx !== index));
      showToast("Item removed from bag", undefined, "info");
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  const getCartTotals = useCallback(() => {
    const subtotal = cart.reduce((sum, item) => {
      const prod = products.find((p) => p.id === item.productId);
      return sum + (prod ? prod.priceInr * item.quantity : 0);
    }, 0);

    let discount = 0;
    if (appliedCoupon && appliedCoupon.isActive && subtotal >= appliedCoupon.minOrderInr) {
      discount =
        appliedCoupon.discountType === "percent"
          ? Math.round((subtotal * appliedCoupon.value) / 100)
          : appliedCoupon.value;
    }

    const taxable = Math.max(0, subtotal - discount);
    const tax = Math.round(taxable * 0.03); // 3% GST for fine jewellery in India
    const shipping = subtotal === 0 || subtotal >= 25000 ? 0 : 750;
    const total = taxable + tax + shipping;
    const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

    return { subtotal, discount, tax, shipping, total, itemCount };
  }, [cart, products, appliedCoupon]);

  const applyCouponCode = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      const found = coupons.find((c) => c.code === normalized && c.isActive);
      if (!found) {
        return { success: false, message: "Privilege code not recognised or inactive." };
      }
      const { subtotal } = getCartTotals();
      if (subtotal < found.minOrderInr) {
        return {
          success: false,
          message: `Minimum order of ₹${found.minOrderInr.toLocaleString("en-IN")} required for ${found.code}.`,
        };
      }
      setAppliedCoupon(found);
      showToast(`Code ${found.code} applied`, found.description, "success");
      return { success: true, message: found.description };
    },
    [coupons, getCartTotals, showToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast("Privilege code removed", undefined, "info");
  }, [showToast]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const prod = products.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast("Removed from Wishlist", prod?.name, "info");
          return prev.filter((id) => id !== productId);
        }
        showToast("Saved to Wishlist", prod?.name, "success");
        return [productId, ...prev];
      });
    },
    [products, showToast]
  );

  const addRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  }, []);

  const loginDemo = useCallback(
    (email: string, name?: string, role: "customer" | "admin" = "customer") => {
      const nextUser: CustomerUser = {
        id: `usr-${Date.now()}`,
        name: name || email.split("@")[0].replace(/[._-]/g, " "),
        email,
        phone: "+91 98200 11223",
        role,
        addresses: [
          {
            id: "addr-1",
            label: "Residence",
            fullName: name || "Maison Collector",
            phone: "+91 98200 11223",
            line1: "14B, Altamount Road",
            line2: "Cumballa Hill",
            city: "Mumbai",
            state: "Maharashtra",
            pincode: "400026",
            country: "India",
            isDefault: true,
          },
        ],
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setUser(nextUser);
      showToast("Welcome to Maison Elara", `Signed in as ${nextUser.email}`, "success");
    },
    [showToast]
  );

  const registerDemo = useCallback(
    (name: string, email: string, phone: string) => {
      const nextUser: CustomerUser = {
        id: `usr-${Date.now()}`,
        name,
        email,
        phone,
        role: "customer",
        addresses: [],
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setUser(nextUser);
      showToast("Account Created", `Welcome, ${name}.`, "success");
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast("Signed out", "We look forward to welcoming you again.", "info");
  }, [showToast]);

  const addAddress = useCallback(
    (address: Omit<Address, "id">) => {
      setUser((prev) => {
        if (!prev) return prev;
        const newAddr: Address = { ...address, id: `addr-${Date.now()}` };
        return { ...prev, addresses: [newAddr, ...prev.addresses] };
      });
      showToast("Address saved", undefined, "success");
    },
    [showToast]
  );

  const removeAddress = useCallback((id: string) => {
    setUser((prev) =>
      prev ? { ...prev, addresses: prev.addresses.filter((a) => a.id !== id) } : prev
    );
  }, []);

  const createOrder = useCallback(
    (orderInput: Omit<Order, "id" | "orderNumber" | "createdAt">): Order => {
      const number = `ELR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const created: Order = {
        ...orderInput,
        id: `ord-${Date.now()}`,
        orderNumber: number,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setOrders((prev) => [created, ...prev]);
      clearCart();
      return created;
    },
    [clearCart]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: Order["status"], trackingNumber?: string) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status, trackingNumber: trackingNumber ?? o.trackingNumber } : o
        )
      );
      showToast("Order Updated", `Status set to ${status}`, "success");
    },
    [showToast]
  );

  const addProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => [product, ...prev]);
      showToast("Piece Added", product.name, "success");
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (product: Product) => {
      setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
      showToast("Piece Updated", product.name, "success");
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast("Piece Removed", undefined, "info");
    },
    [showToast]
  );

  const addCoupon = useCallback(
    (coupon: Coupon) => {
      setCoupons((prev) => [coupon, ...prev]);
      showToast("Privilege Code Created", coupon.code, "success");
    },
    [showToast]
  );

  const toggleCoupon = useCallback((code: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code === code ? { ...c, isActive: !c.isActive } : c))
    );
  }, []);

  const toggleReviewApproval = useCallback((reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, approved: !r.approved } : r))
    );
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string) => {
      const cleaned = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
        return { success: false, message: "Please enter a valid email address." };
      }
      if (subscribers.includes(cleaned)) {
        return { success: true, message: "You are already subscribed to the Maison journal." };
      }
      setSubscribers((prev) => [cleaned, ...prev]);
      showToast("Welcome to the Private List", "You will receive seasonal dispatches.", "success");
      return { success: true, message: "Thank you for joining the Maison Elara private list." };
    },
    [subscribers, showToast]
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        recentlyViewed,
        orders,
        coupons,
        reviews,
        subscribers,
        user,
        cartDrawerOpen,
        searchOpen,
        toasts,
        appliedCoupon,
        setCartDrawerOpen,
        setSearchOpen,
        showToast,
        dismissToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        applyCouponCode,
        removeCoupon,
        toggleWishlist,
        addRecentlyViewed,
        loginDemo,
        registerDemo,
        logout,
        addAddress,
        removeAddress,
        createOrder,
        updateOrderStatus,
        addProduct,
        updateProduct,
        deleteProduct,
        addCoupon,
        toggleCoupon,
        toggleReviewApproval,
        subscribeNewsletter,
        getCartTotals,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
