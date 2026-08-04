import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ChevronRight } from 'lucide-react'
import { Product, Category } from '@/types'
import { productService, categoryService } from '@/services/api'
import { ProductCard } from '@/components/ProductCard'
import { ProductSkeleton } from '@/components/Skeleton'

export function Home() {
  const [destacados, setDestacados] = useState<Product[]>([])
  const [nuevos, setNuevos] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([productService.getDestacados(), productService.getNuevos(), categoryService.getAll()])
      .then(([d, n, c]) => { setDestacados(d); setNuevos(n); setCategories(c) })
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (q.trim()) navigate(`/products?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 via-orange-400 to-amber-400 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow">Todo lo que necesitás, en un solo lugar</h1>
          <p className="text-orange-100 text-lg mb-8">Comprá y vendé con la mejor experiencia de marketplace</p>
          <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="¿Qué estás buscando?" className="w-full pl-12 pr-4 py-3.5 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-white/50" />
            </div>
            <button type="submit" className="bg-white text-orange-500 font-bold px-6 py-3.5 rounded-xl hover:bg-orange-50 transition-colors">Buscar</button>
          </form>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
        {/* Categories */}
        <section>
          <h2 className="text-xl font-bold mb-5">Categorías</h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-11 gap-3">
            {categories.map(cat => (
              <Link key={cat.id} to={`/products?categoria=${encodeURIComponent(cat.nombre)}`}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-orange-300 hover:shadow-md transition-all">
                <span className="text-2xl">{cat.icono}</span>
                <span className="text-xs text-center font-medium text-gray-600 dark:text-gray-400 leading-tight">{cat.nombre}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Destacados */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold">🔥 Productos destacados</h2>
            <Link to="/products" className="flex items-center gap-1 text-orange-500 text-sm font-medium hover:underline">Ver todos <ChevronRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {loading ? Array(4).fill(0).map((_, i) => <ProductSkeleton key={i} />) : destacados.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Nuevos */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold">✨ Nuevos ingresos</h2>
            <Link to="/products?orden=nuevo" className="flex items-center gap-1 text-orange-500 text-sm font-medium hover:underline">Ver todos <ChevronRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {loading ? Array(4).fill(0).map((_, i) => <ProductSkeleton key={i} />) : nuevos.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Banner vender */}
        <section className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">¿Tenés algo para vender?</h2>
            <p className="text-gray-400">Publicá tus productos gratis y llegá a miles de compradores</p>
          </div>
          <Link to="/seller" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-xl transition-colors whitespace-nowrap">Empezar a vender</Link>
        </section>
      </div>
    </div>
  )
}
