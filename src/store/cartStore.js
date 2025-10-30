import create from 'zustand'

export const useCart = create((set) => ({
  items: [],
  add: (product) => set((state) => {
    const exists = state.items.find(i => i.id === product.id)
    if (exists) {
      return { items: state.items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) }
    }
    return { items: [...state.items, { ...product, qty: 1 }] }
  }),
  remove: (id) => set((state) => ({ items: state.items.filter(i => i.id !== id) })),
  changeQty: (id, qty) => set((state) => ({ items: state.items.map(i => i.id === id ? { ...i, qty } : i) })),
  clear: () => set({ items: [] })
}))