import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'xxivk_cart_v1'

const lineId = (product, variant) =>
  variant != null ? `${product.id}::${variant}` : product.id

function init() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { product, qty, variant } = action
      const id = lineId(product, variant)
      const existing = state.find((i) => i.lineId === id)
      if (existing) {
        return state.map((i) =>
          i.lineId === id ? { ...i, qty: i.qty + qty } : i
        )
      }
      const price = variant != null ? Number(variant) : product.price
      return [
        ...state,
        {
          lineId: id,
          id: product.id,
          name: product.name,
          price,
          variant: variant ?? null,
          accent: product.accent,
          category: product.category,
          qty,
        },
      ]
    }
    case 'REMOVE':
      return state.filter((i) => i.lineId !== action.lineId)
    case 'QTY':
      return state
        .map((i) =>
          i.lineId === action.lineId ? { ...i, qty: Math.max(1, action.qty) } : i
        )
        .filter((i) => i.qty > 0)
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, init)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable — ignore */
    }
  }, [items])

  // Lock body scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0)
    const subtotal = items.reduce((n, i) => n + i.price * i.qty, 0)
    return {
      items,
      count,
      subtotal,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen((v) => !v),
      addItem: (product, qty = 1, variant = null) => {
        dispatch({ type: 'ADD', product, qty, variant })
        setIsOpen(true)
      },
      removeItem: (id) => dispatch({ type: 'REMOVE', lineId: id }),
      setQty: (id, qty) => dispatch({ type: 'QTY', lineId: id, qty }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }
  }, [items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
