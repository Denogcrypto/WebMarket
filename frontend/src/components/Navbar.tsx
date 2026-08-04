import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart, Search, Store, Sun, Moon, Menu, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'

interface Props { dark: boolean; toggleDark: () => void }

export function Navbar({ dark, toggleDark }: Props) {
  const { count } = useCart()
  const [q, setQ] = useState('')
  const [menu, setMenu] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (q.trim()) navigate(`/products?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-orange-500 shrink-0">
          <Store className="h-6 w-6" />
          <span className="hidden sm:block">WebMarket</span>
        </Link>

        <form onSubmit={handleSearch} className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Buscar productos..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
        </form>

        <div className="flex items-center gap-2 shrink-0">
          <button onClick={toggleDark} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Link to="/favorites" className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors hidden sm:flex">
            <Heart className="h-5 w-5" />
          </Link>
          <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && <span className="absolute -top-0.5 -right-0.5 bg-orange-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold">{count}</span>}
          </Link>
          <Link to="/seller" className="hidden md:flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors">
            Vender
          </Link>
        </div>
      </div>

      {/* Categories bar */}
      <div className="border-t border-gray-100 dark:border-gray-800 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400 overflow-x-auto">
          {['Electrónica','Hogar','Moda','Deportes','Tecnología','Belleza','Juguetes','Libros','Mascotas','Automotor'].map(cat => (
            <Link key={cat} to={`/products?categoria=${encodeURIComponent(cat)}`} className="hover:text-orange-500 whitespace-nowrap transition-colors">
              {cat}
            </Link>
          ))}
        </div>
      </div>
    </header>
  )
}
