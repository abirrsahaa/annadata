import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product, Variant } from '@prisma/client'
import { ExtendedCartItem } from '../../types'

interface CartStore {
  items: ExtendedCartItem[]
  isDrawerOpen: boolean
  addItem: (product: Product, variant: Variant, quantity: number, orderType: 'bulk' | 'selective') => void
  removeItem: (cartItemId: string) => void
  updateQuantity: (cartItemId: string, quantity: number) => void
  clearCart: () => void
  openDrawer: () => void
  closeDrawer: () => void
  totalItems: () => number
  subtotal: () => number
  bulkDiscount: () => number
  setItems: (items: ExtendedCartItem[]) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      totalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
      subtotal: () => {
        return get().items.reduce((total, item) => {
          const price = item.orderType === 'bulk' ? item.variant.bulkPrice : item.variant.price
          return total + (price * item.quantity)
        }, 0)
      },
      bulkDiscount: () => {
        return get().items.reduce((total, item) => {
          if (item.orderType === 'bulk') {
            return total + ((item.variant.price - item.variant.bulkPrice) * item.quantity)
          }
          return total
        }, 0)
      },
      addItem: (product, variant, quantity, orderType) => {
        set((state) => {
          const existingItem = state.items.find(i => i.variantId === variant.id && i.orderType === orderType)
          if (existingItem) {
            return {
              items: state.items.map(i => 
                i.id === existingItem.id ? { ...i, quantity: i.quantity + quantity } : i
              ),
              isDrawerOpen: true
            }
          }
          return {
            items: [...state.items, {
              id: Math.random().toString(36).substring(7),
              productId: product.id,
              variantId: variant.id,
              quantity,
              orderType,
              product,
              variant
            }],
            isDrawerOpen: true
          }
        })
      },
      removeItem: (id) => set((state) => ({ items: state.items.filter(i => i.id !== id) })),
      updateQuantity: (id, quantity) => set((state) => ({
        items: state.items.map(i => i.id === id ? { ...i, quantity } : i)
      })),
      clearCart: () => set({ items: [] }),
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      setItems: (items) => set({ items })
    }),
    {
      name: 'annadaata-cart',
      partialize: (state) => ({ items: state.items }) 
    }
  )
)
