import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from './products'

export interface CartItem {
  key: string
  product: Product
  size: string
  color: string
  qty: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  promoCode: string
  promoApplied: boolean
  addItem: (product: Product, size: string, color: string, qty: number) => void
  removeItem: (key: string) => void
  updateQty: (key: string, qty: number) => void
  applyPromo: (code: string) => boolean
  openCart: () => void
  closeCart: () => void
  totalItems: () => number
  subtotal: () => number
  discount: () => number
  shipping: () => number
  total: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      promoCode: '',
      promoApplied: false,

      addItem: (product, size, color, qty) => {
        const key = `${product.id}-${size}-${color}`
        set(state => {
          const existing = state.items.find(i => i.key === key)
          if (existing) {
            return {
              items: state.items.map(i =>
                i.key === key ? { ...i, qty: Math.min(i.qty + qty, 10) } : i
              )
            }
          }
          return { items: [...state.items, { key, product, size, color, qty }] }
        })
      },

      removeItem: (key) =>
        set(state => ({ items: state.items.filter(i => i.key !== key) })),

      updateQty: (key, qty) =>
        set(state => ({
          items: state.items.map(i =>
            i.key === key ? { ...i, qty: Math.max(1, Math.min(qty, 10)) } : i
          )
        })),

      applyPromo: (code) => {
        if (code.trim().toUpperCase() === 'SHARA10') {
          set({ promoCode: code, promoApplied: true })
          return true
        }
        return false
      },

      openCart:  () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.qty, 0),
      subtotal:   () => get().items.reduce((sum, i) => sum + i.product.price * i.qty, 0),
      discount:   () => get().promoApplied ? Math.round(get().subtotal() * 0.1) : 0,
      shipping:   () => {
        const sub = get().subtotal() - get().discount()
        return sub >= 250000 ? 0 : 15000
      },
      total: () => get().subtotal() - get().discount() + get().shipping(),
    }),
    { name: 'shara-cart' }
  )
)
