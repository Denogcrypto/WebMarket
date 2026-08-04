import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { Product, CartItem } from '@/types'

interface CartContextType {
  items: CartItem[]
  favorites: string[]
  addToCart: (product: Product) => void
  removeFromCart: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clearCart: () => void
  toggleFavorite: (id: string) => void
  total: number
  count: number
}

const CartContext = createContext<CartContextType | null>(null)

const LS_CART = 'webmarket_cart'
const LS_FAV = 'webmarket_favorites'

const loadCart = (): CartItem[] => { try { return JSON.parse(localStorage.getItem(LS_CART) || '[]') } catch { return [] } }
const loadFavs = (): string[] => { try { return JSON.parse(localStorage.getItem(LS_FAV) || '[]') } catch { return [] } }

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)
  const [favorites, setFavorites] = useState<string[]>(loadFavs)

  const save = (newItems: CartItem[]) => { setItems(newItems); localStorage.setItem(LS_CART, JSON.stringify(newItems)) }
  const saveFavs = (favs: string[]) => { setFavorites(favs); localStorage.setItem(LS_FAV, JSON.stringify(favs)) }

  const addToCart = useCallback((product: Product) => {
    const existing = items.find(i => i.product.id === product.id)
    if (existing) {
      save(items.map(i => i.product.id === product.id ? { ...i, cantidad: i.cantidad + 1 } : i))
    } else {
      save([...items, { product, cantidad: 1 }])
    }
  }, [items])

  const removeFromCart = useCallback((id: string) => save(items.filter(i => i.product.id !== id)), [items])

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) return removeFromCart(id)
    save(items.map(i => i.product.id === id ? { ...i, cantidad: qty } : i))
  }, [items])

  const clearCart = useCallback(() => save([]), [])

  const toggleFavorite = useCallback((id: string) => {
    saveFavs(favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id])
  }, [favorites])

  const total = items.reduce((sum, i) => sum + i.product.precio * i.cantidad, 0)
  const count = items.reduce((sum, i) => sum + i.cantidad, 0)

  return (
    <CartContext.Provider value={{ items, favorites, addToCart, removeFromCart, updateQty, clearCart, toggleFavorite, total, count }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
