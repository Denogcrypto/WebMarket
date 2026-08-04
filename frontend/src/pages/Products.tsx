import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { Product } from '@/types'
import { productService } from '@/services/api'
import { ProductCard } from '@/components/ProductCard'
import { ProductSkeleton } from '@/components/Skeleton'

const CATS = ['Electrónica','Hogar','Moda','Deportes','Tecnología','Belleza','Juguetes','Libros','Mascotas','Automotor','Otros']

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  const q = searchParams.get('q') || ''
  const categoria = searchParams.get('categoria') || ''
  const orden = searchParams.get('orden') || ''

  useEffect(() => {
    setLoading(true)
    productService.getAll({ q, categoria, orden }).then(setProducts).finally(() => setLoading(false))
  }, [q, categoria, orden])

  const set = (key: string, val: string) => {
    const p = new URLSearchParams(searchParams)
    if (val) p.set(key, val); else p.delete(key)
    setSearchParams(p)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold flex-1">{q ? `Resultados para "${q}"` : 'Productos'}</h1>
        <div className="flex items-center gap-2 flex-wrap">
          <SlidersHorizontal className="h-4 w-4 text-gray-400" />
          <select value={categoria} onChange={e => set('categoria', e.target.value)} className="text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400">
            <option value="">Todas las categorías</option>
            {CATS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={orden} onChange={e => set('orden', e.target.value)} className="text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400">
            <option value="">Relevancia</option>
            <option value="precio_asc">Menor precio</option>
            <option value="precio_desc">Mayor precio</option>
            <option value="nuevo">Más nuevos</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-4">{!loading && `${products.length} productos encontrados`}</p>

      {!loading && products.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-6xl mb-4">🔍</div>
          <p className="font-medium text-lg">No se encontraron productos</p>
          <p className="text-sm">Intentá con otros filtros</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {loading ? Array(10).fill(0).map((_, i) => <ProductSkeleton key={i} />) : products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
