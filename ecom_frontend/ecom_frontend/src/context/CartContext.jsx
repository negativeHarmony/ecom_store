import { createContext, useState, useEffect, useCallback } from 'react'
import api from '../api.js'

export const CartContext = createContext({ cartCount: 0, refreshCartCount: () => {}, incrementCartCount: () => {} })

const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0)

  const refreshCartCount = useCallback(() => {
    const cartCode = localStorage.getItem('cart_code')
    if (!cartCode) return
    api.get(`get_cart_count?cart_code=${cartCode}`)
      .then(res => setCartCount(res.data.num_of_items || 0))
      .catch(() => {})
  }, [])

  const incrementCartCount = useCallback(() => {
    setCartCount(prev => prev + 1)
  }, [])

  useEffect(() => {
    refreshCartCount()
  }, [refreshCartCount])

  return (
    <CartContext.Provider value={{ cartCount, refreshCartCount, incrementCartCount }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
