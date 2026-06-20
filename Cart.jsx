import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

const STORAGE_KEY = 'lunara_cart'

function loadInitialCart() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size, quantity } = action.payload
      const existingIndex = state.findIndex(
        (item) => item.id === product.id && item.size === size
      )
      if (existingIndex > -1) {
        const next = [...state]
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        }
        return next
      }
      return [
        ...state,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          color: product.color,
          size,
          quantity,
        },
      ]
    }
    case 'UPDATE_QUANTITY': {
      const { id, size, quantity } = action.payload
      if (quantity <= 0) {
        return state.filter((item) => !(item.id === id && item.size === size))
      }
      return state.map((item) =>
        item.id === id && item.size === size ? { ...item, quantity } : item
      )
    }
    case 'REMOVE_ITEM': {
      const { id, size } = action.payload
      return state.filter((item) => !(item.id === id && item.size === size))
    }
    case 'CLEAR_CART':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadInitialCart)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // storage unavailable — fail silently, cart still works in-memory
    }
  }, [items])

  const addItem = (product, size, quantity = 1) =>
    dispatch({ type: 'ADD_ITEM', payload: { product, size, quantity } })

  const updateQuantity = (id, size, quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, size, quantity } })

  const removeItem = (id, size) =>
    dispatch({ type: 'REMOVE_ITEM', payload: { id, size } })

  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const value = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    itemCount,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
