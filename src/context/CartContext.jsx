import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import products from '../data/products'

const CartContext = createContext(null)
const STORAGE_KEY = 'punjab-attar-cart'

const loadInitialItems = () => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const saved = JSON.parse(raw)
    if (!Array.isArray(saved)) return []
    return saved
      .map(({ id, quantity }) => {
        const product = products.find((p) => p.id === id)
        return product ? { product, quantity } : null
      })
      .filter(Boolean)
  } catch {
    return []
  }
}

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadInitialItems)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const serialisable = items.map((it) => ({ id: it.product.id, quantity: it.quantity }))
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(serialisable))
  }, [items])

  const addToCart = useCallback((product) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.product.id === product.id)
      if (existing) {
        return prev.map((it) =>
          it.product.id === product.id ? { ...it, quantity: it.quantity + 1 } : it
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((productId) => {
    setItems((prev) => prev.filter((it) => it.product.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId, quantity) => {
    setItems((prev) =>
      prev
        .map((it) => (it.product.id === productId ? { ...it, quantity: Math.max(1, quantity) } : it))
        .filter((it) => it.quantity > 0)
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const totalCount = useMemo(() => items.reduce((sum, it) => sum + it.quantity, 0), [items])
  const totalValue = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity * it.product.priceValue, 0),
    [items]
  )

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isOpen,
    openCart,
    closeCart,
    totalCount,
    totalValue,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
