import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, Heart, ArrowLeft, Star, Package, Truck } from 'lucide-react'
import { Product } from '@/types'
import { productService } from '@/services/api'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/utils/cn'

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const { addToCart, toggleFavorite, favorites } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    if (!id) return
    productService.getById(id).then(setProduct).finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="max-w-5xl mx-auto px-4 py-10 animate-pulse"><div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-2xl" /></div>
  if (!product) return <div className="text-center py-20"><p className="text-2xl">😕</p><p>Producto no encontrado</p></div>

  const isFav = favorites.includes(product.id)
  const outOfStock = product.stock === 0

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
    toast(`${product.nombre} agregado al carrito`)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      <Link to="/products" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-orange-500 mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Volver a productos
      </Link>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-square bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden">
          {product.imagenes?.[0] ? (
            <img src={product.imagenes[0]} alt={product.nombre} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-8xl">🛍️</div>
          )}
        </div>
        <div className="space-y-5">
          <div>
            <p className="text-sm text-orange-500 font-medium mb-1">{product.categoria}</p>
            <h1 className="text-2xl font-bold mb-2">{product.nombre}</h1>
            <div className="flex items-center gap-2">
              <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} className="h-4 w-4 fill-orange-400 text-orange-400" />)}</div>
              <span className="text-sm text-gray-400">{product.vistas} visitas</span>
            </div>
          </div>
          <div className="text-3xl font-extrabold text-orange-500">${product.precio.toLocaleString('es-AR')}</div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{product.descripcion}</p>
          <div className="flex items-center gap-4 text-sm">
            <div className={cn('flex items-center gap-1.5 font-medium', outOfStock ? 'text-red-500' : 'text-green-600')}>
              <Package className="h-4 w-4" />
              {outOfStock ? 'Sin stock' : `${product.stock} disponibles`}
            </div>
            <div className="flex items-center gap-1.5 text-gray-500"><Truck className="h-4 w-4" /> Envío disponible</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-bold">−</button>
              <span className="px-4 py-2 font-semibold">{qty}</span>
              <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-bold">+</button>
            </div>
            <button onClick={handleAdd} disabled={outOfStock} className={cn('flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold transition-colors', outOfStock ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600 text-white')}>
              <ShoppingCart className="h-5 w-5" /> Agregar al carrito
            </button>
            <button onClick={() => { toggleFavorite(product.id); toast(isFav ? 'Quitado de favoritos' : 'Guardado en favoritos', 'info') }} className={cn('p-2.5 rounded-xl border transition-colors', isFav ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 dark:border-gray-700 hover:border-red-300')}>
              <Heart className="h-5 w-5" fill={isFav ? 'currentColor' : 'none'} />
            </button>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-sm">
            <p className="text-gray-500 mb-1">Vendido por</p>
            <p className="font-bold">{product.vendedor}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
