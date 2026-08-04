import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { Product } from '@/types'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/utils/cn'

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, favorites } = useCart()
  const { toast } = useToast()
  const isFav = favorites.includes(product.id)
  const outOfStock = product.stock === 0

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    if (outOfStock) return
    addToCart(product)
    toast(`${product.nombre} agregado al carrito`)
  }

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault()
    toggleFavorite(product.id)
    toast(isFav ? 'Eliminado de favoritos' : 'Agregado a favoritos', 'info')
  }

  return (
    <Link to={`/products/${product.id}`} className="group block bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden animate-fade-in">
      <div className="relative aspect-square bg-gray-50 dark:bg-gray-800 overflow-hidden">
        {product.imagenes?.[0] ? (
          <img src={product.imagenes[0]} alt={product.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">🛍️</div>
        )}
        <button onClick={handleFav} className={cn('absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm transition-colors', isFav ? 'text-red-500' : 'text-gray-400 hover:text-red-400')}>
          <Heart className="h-4 w-4" fill={isFav ? 'currentColor' : 'none'} />
        </button>
        {outOfStock && <div className="absolute inset-0 bg-black/40 flex items-center justify-center"><span className="bg-black/70 text-white text-xs font-bold px-3 py-1 rounded-full">Sin stock</span></div>}
      </div>
      <div className="p-3.5">
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-1 truncate">{product.vendedor}</p>
        <h3 className="font-semibold text-sm line-clamp-2 leading-snug mb-2">{product.nombre}</h3>
        <div className="flex items-center gap-1 mb-2.5">
          {[1,2,3,4,5].map(s => <Star key={s} className="h-3 w-3 fill-orange-400 text-orange-400" />)}
          <span className="text-xs text-gray-400 ml-1">({product.vistas})</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-orange-500">${product.precio.toLocaleString('es-AR')}</span>
          <button onClick={handleAdd} disabled={outOfStock} className={cn('p-2 rounded-xl transition-colors', outOfStock ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600 text-white')}>
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Link>
  )
}
