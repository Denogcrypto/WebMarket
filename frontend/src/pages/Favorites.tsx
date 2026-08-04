import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Product } from '@/types'
import { productService } from '@/services/api'
import { useCart } from '@/context/CartContext'
import { ProductCard } from '@/components/ProductCard'
import { ProductSkeleton } from '@/components/Skeleton'

export function Favorites() {
  const { favorites } = useCart()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (favorites.length === 0) { setLoading(false); return }
    productService.getAll({ estado: 'publicado' })
      .then(all => setProducts(all.filter(p => favorites.includes(p.id))))
      .finally(() => setLoading(false))
  }, [favorites])

  if (!loading && favorites.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <Heart className="h-16 w-16 mx-auto text-gray-300 mb-4" />
      <h2 className="text-xl font-bold mb-2">Sin favoritos todavía</h2>
      <p className="text-gray-500 mb-6">Guardá los productos que te gustan</p>
      <Link to="/" className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors">Explorar</Link>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl font-bold mb-6">❤️ Mis favoritos ({products.length})</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {loading ? Array(4).fill(0).map((_, i) => <ProductSkeleton key={i} />) : products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
