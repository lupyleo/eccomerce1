import { create } from "zustand";
import { CartItem, WishlistItem, User, Order, Product } from "@/types";
import { demoOrders } from "@/data/orders";
import { generateOrderId } from "@/lib/utils";

// ============================================================
// Cart Store
// ============================================================
interface CartStore {
  items: CartItem[];
  addItem: (product: Product, size: string, color: string) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (
    productId: string,
    size: string,
    color: string,
    quantity: number
  ) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  getShippingFee: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (product, size, color) => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
        };
        return { items: newItems };
      }

      return {
        items: [
          ...state.items,
          { product, quantity: 1, selectedSize: size, selectedColor: color },
        ],
      };
    });
  },

  removeItem: (productId, size, color) => {
    set((state) => ({
      items: state.items.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
          )
      ),
    }));
  },

  updateQuantity: (productId, size, color, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId, size, color);
      return;
    }
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId &&
        item.selectedSize === size &&
        item.selectedColor === color
          ? { ...item, quantity }
          : item
      ),
    }));
  },

  clearCart: () => set({ items: [] }),

  getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

  getTotalPrice: () =>
    get().items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    ),

  getShippingFee: () => {
    const total = get().getTotalPrice();
    return total >= 100000 ? 0 : 3000;
  },
}));

// ============================================================
// Wishlist Store
// ============================================================
interface WishlistStore {
  items: WishlistItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>((set, get) => ({
  items: [],

  addItem: (productId) => {
    set((state) => ({
      items: [
        ...state.items,
        { productId, addedAt: new Date().toISOString() },
      ],
    }));
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId),
    }));
  },

  toggleItem: (productId) => {
    const isIn = get().isInWishlist(productId);
    if (isIn) {
      get().removeItem(productId);
    } else {
      get().addItem(productId);
    }
  },

  isInWishlist: (productId) =>
    get().items.some((item) => item.productId === productId),
}));

// ============================================================
// Auth Store
// ============================================================
interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  orders: Order[];
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  addOrder: (order: Omit<Order, "id" | "userId" | "createdAt" | "updatedAt">) => Order;
}

const demoUser: User = {
  id: "user-1",
  email: "demo@stylehaus.com",
  name: "김서연",
  phone: "010-1234-5678",
  address: {
    zipCode: "06100",
    city: "서울특별시",
    district: "강남구",
    street: "테헤란로 123",
    detail: "아파트 1501호",
  },
  createdAt: "2025-06-15T09:00:00Z",
};

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  orders: [],

  login: (email: string, _password: string) => {
    if (email === "demo@stylehaus.com") {
      set({ user: demoUser, isAuthenticated: true, orders: demoOrders });
      return true;
    }
    const newUser: User = {
      id: "user-" + Date.now(),
      email,
      name: email.split("@")[0],
      createdAt: new Date().toISOString(),
    };
    set({ user: newUser, isAuthenticated: true, orders: [] });
    return true;
  },

  signup: (name: string, email: string, _password: string) => {
    const newUser: User = {
      id: "user-" + Date.now(),
      email,
      name,
      createdAt: new Date().toISOString(),
    };
    set({ user: newUser, isAuthenticated: true, orders: [] });
    return true;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, orders: [] });
  },

  updateProfile: (updates) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    }));
  },

  addOrder: (orderData) => {
    const order: Order = {
      ...orderData,
      id: generateOrderId(),
      userId: get().user?.id || "guest",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set((state) => ({ orders: [order, ...state.orders] }));
    return order;
  },
}));
