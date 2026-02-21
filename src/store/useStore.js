import { create } from 'zustand';

/**
 * Global State Management menggunakan Zustand
 * Mengelola: cart, wishlist, filter, sort
 */
const useStore = create((set, get) => ({
  // ─── State ────────────────────────────────────────────────
  cart: [],
  wishlist: [],
  activeFilter: 'all',
  sortBy: 'default',
  activeCategory: 'all',
  isCartOpen: false,

  // ─── Cart Actions ─────────────────────────────────────────
  addToCart: (product) => {
    const { cart } = get();
    const existing = cart.find((i) => i.id === product.id);
    if (existing) {
      set({
        cart: cart.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        ),
      });
    } else {
      set({ cart: [...cart, { ...product, qty: 1 }] });
    }
  },

  removeFromCart: (productId) => {
    set({ cart: get().cart.filter((i) => i.id !== productId) });
  },

  updateQty: (productId, delta) => {
    const { cart } = get();
    const updated = cart
      .map((i) =>
        i.id === productId ? { ...i, qty: Math.max(0, i.qty + delta) } : i
      )
      .filter((i) => i.qty > 0);
    set({ cart: updated });
  },

  clearCart: () => set({ cart: [] }),

  // ─── Wishlist Actions ─────────────────────────────────────
  toggleWishlist: (productId) => {
    const { wishlist } = get();
    set({
      wishlist: wishlist.includes(productId)
        ? wishlist.filter((id) => id !== productId)
        : [...wishlist, productId],
    });
  },

  // ─── Filter / Sort Actions ────────────────────────────────
  setActiveFilter: (filter) => set({ activeFilter: filter }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setActiveCategory: (cat) => set({ activeCategory: cat }),

  // ─── Cart UI ──────────────────────────────────────────────
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen })),

  // ─── Computed (derived values) ────────────────────────────
  cartCount: () => get().cart.reduce((sum, i) => sum + i.qty, 0),
  cartTotal: () => get().cart.reduce((sum, i) => sum + i.price * i.qty, 0),
}));

export default useStore;
