"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Language } from "@/lib/catalog";
import type { CartLineItem, NamePlateCustomization } from "@/lib/pricing";
import { normalizeCouponCode } from "@/lib/pricing";

export interface SavedOrderRecord {
  orderId: string;
  createdAt: string;
  items: CartLineItem[];
  subtotal: number;
  couponCode: string | null;
  couponDiscount: number;
  shippingFee: number;
  total: number;
  paymentMethod: "cod" | "razorpay";
  paymentStatus: string;
  paymentId: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
  };
}

interface AppState {
  cart: CartLineItem[];
  wishlist: string[];
  language: Language;
  couponCode: string | null;
  orderNotes: string;
  cartDrawerOpen: boolean;
  diyaLit: boolean;
  lastOrder: SavedOrderRecord | null;

  addToCart: (
    item: Omit<CartLineItem, "key" | "quantity">,
    quantity?: number,
    openDrawer?: boolean
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  setCouponCode: (code: string | null) => void;
  setOrderNotes: (notes: string) => void;
  setCartDrawerOpen: (open: boolean) => void;
  toggleWishlist: (productId: string) => void;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  toggleDiya: () => void;
  setLastOrder: (order: SavedOrderRecord) => void;
}

function makeCartKey(productId: string, variantId: string, customization?: NamePlateCustomization): string {
  if (!customization) return `${productId}::${variantId}`;
  return `${productId}::${variantId}::${customization.plateSize}::${customization.fontChoice}::${customization.alignment}::${customization.nameText}::${customization.line2Text ?? ""}`;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      language: "en",
      couponCode: null,
      orderNotes: "",
      cartDrawerOpen: false,
      diyaLit: false,
      lastOrder: null,

      addToCart: (item, quantity = 1, openDrawer = true) => {
        const key = makeCartKey(item.productId, item.variantId, item.customization);
        const existing = get().cart.find((c) => c.key === key);
        if (existing) {
          set({
            cart: get().cart.map((c) =>
              c.key === key ? { ...c, quantity: c.quantity + quantity } : c
            ),
            cartDrawerOpen: openDrawer,
          });
        } else {
          set({
            cart: [...get().cart, { ...item, key, quantity }],
            cartDrawerOpen: openDrawer,
          });
        }
      },

      updateQuantity: (key, quantity) => {
        if (quantity <= 0) {
          set({ cart: get().cart.filter((c) => c.key !== key) });
          return;
        }
        set({
          cart: get().cart.map((c) => (c.key === key ? { ...c, quantity } : c)),
        });
      },

      removeFromCart: (key) => {
        set({ cart: get().cart.filter((c) => c.key !== key) });
      },

      clearCart: () => set({ cart: [], couponCode: null, orderNotes: "" }),

      setCouponCode: (code) =>
        set({ couponCode: code ? normalizeCouponCode(code) : null }),

      setOrderNotes: (notes) => set({ orderNotes: notes }),

      setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),

      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        set({
          wishlist: exists
            ? get().wishlist.filter((id) => id !== productId)
            : [...get().wishlist, productId],
        });
      },

      setLanguage: (lang) => set({ language: lang }),

      toggleLanguage: () =>
        set({ language: get().language === "en" ? "hi" : "en" }),

      toggleDiya: () => set({ diyaLit: !get().diyaLit }),

      setLastOrder: (order) => set({ lastOrder: order }),
    }),
    {
      name: "kritika-arts-store-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        language: state.language,
        couponCode: state.couponCode,
        orderNotes: state.orderNotes,
        lastOrder: state.lastOrder,
      }),
    }
  )
);
