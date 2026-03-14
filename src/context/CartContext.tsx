import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Product, ProductVariant } from '../data/products'

export type CartItem = {
  product: Product
  variant: ProductVariant
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  totalItems: number
  addItem: (product: Product, variant: ProductVariant) => void
  removeItem: (productId: string, variant: ProductVariant) => void
  updateQuantity: (productId: string, variant: ProductVariant, quantity: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)
const STORAGE_KEY = 'tanora_cart_v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      return stored ? (JSON.parse(stored) as CartItem[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore write errors
    }
  }, [items])

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )

  const addItem = (product: Product, variant: ProductVariant) => {
    setItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          item.variant.size === variant.size &&
          item.variant.color === variant.color,
      )

      if (existing) {
        return prev.map((item) =>
          item === existing
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...prev, { product, variant, quantity: 1 }]
    })
  }

  const removeItem = (productId: string, variant: ProductVariant) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          item.product.id !== productId ||
          item.variant.size !== variant.size ||
          item.variant.color !== variant.color,
      ),
    )
  }

  const updateQuantity = (
    productId: string,
    variant: ProductVariant,
    quantity: number,
  ) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId &&
          item.variant.size === variant.size &&
          item.variant.color === variant.color
            ? { ...item, quantity }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const clear = () => setItems([])

  const value = useMemo(
    () => ({ items, totalItems, addItem, removeItem, updateQuantity, clear }),
    [items, totalItems],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
