import { createContext, useContext, useEffect, useReducer } from 'react'

const CartContext = createContext(null)

function cartReducer(cart, action) {
  switch (action.type) {
    case 'add': {
      const exists = cart.find((item) => item.id === action.product.id)
      if (exists) {
        return cart.map((item) =>
          item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      const { id, title, price, thumbnail } = action.product
      return [...cart, { id, title, price, thumbnail, quantity: 1 }]
    }
    case 'remove':
      return cart.filter((item) => item.id !== action.id)
    case 'update':
      return cart.map((item) =>
        item.id === action.id ? { ...item, quantity: Math.max(1, action.quantity) } : item
      )
    default:
      return cart
  }
}

// Read the saved cart once, when the app starts
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, dispatch, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
