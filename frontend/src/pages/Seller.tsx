import { useEffect, useState } from 'react'
import { Plus, Edit2, Trash2, Eye, EyeOff, TrendingUp, Package, AlertCircle } from 'lucide-react'
import { Product } from '@/types'
import { productService, statsService } from '@/services/api'
import { useToast } from '@/context/ToastContext'
import { ProductSkeleton } from '@/components/Skeleton'

export function Seller() {
  const [products, setProducts] = useState<Product[]>([])
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const { toast } = useToast()

  const load = () => {
    Promise.all([productService.getAll({ estado: '' }), statsService.get()])
      .then(([p, s]) => { setProducts(p); setStats(s) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar este producto?')) return
    await productService.delete(id)
    toast('Producto eliminado', 'error')
    load()
  }

  const handleToggle = async (product: Product) => {
    await productService.update(product.id, { estado: product.estado === 'publicado' ? 'despublicado' : 'publicado' })
    toast(product.estado === 'publicado' ? 'Producto despublicado' : 'Producto publicado', 'info')
    load()
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-bold">Panel del vendedor</h1>
        <button onClick={() => { setEditing(null); setShowForm(true) }} className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-xl font-bold transition-colors">
          <Plus className="h-4 w-4" /> Publicar producto
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total_productos, icon: Package, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' },
            { label: 'Publicados', value: stats.publicados, icon: TrendingUp, color: 'text-green-500 bg-green-50 dark:bg-green-900/20' },
            { label: 'Agotados', value: stats.agotados, icon: AlertCircle, color: 'text-red-500 bg-red-50 dark:bg-red-900/20' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4">
              <div className={`inline-flex p-2 rounded-xl ${s.color} mb-3`}><s.icon className="h-5 w-5" /></div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Products table */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800 font-semibold">Mis productos ({products.length})</div>
        {loading ? (
          <div className="p-4 grid grid-cols-1 gap-3">{Array(3).fill(0).map((_, i) => <ProductSkeleton key={i} />)}</div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No tenés productos publicados</div>
        ) : (
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {products.map(p => (
              <div key={p.id} className="flex items-center gap-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0">
                  {p.imagenes?.[0] ? <img src={p.imagenes[0]} alt={p.nombre} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center">🛍️</div>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{p.nombre}</p>
                  <p className="text-xs text-gray-400">${p.precio.toLocaleString('es-AR')} · Stock: {p.stock} · {p.vistas} vistas</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.estado === 'publicado' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{p.estado}</span>
                <div className="flex gap-1">
                  <button onClick={() => handleToggle(p)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title={p.estado === 'publicado' ? 'Despublicar' : 'Publicar'}>
                    {p.estado === 'publicado' ? <EyeOff className="h-4 w-4 text-gray-500" /> : <Eye className="h-4 w-4 text-green-500" />}
                  </button>
                  <button onClick={() => { setEditing(p); setShowForm(true) }} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><Edit2 className="h-4 w-4 text-gray-500" /></button>
                  <button onClick={() => handleDelete(p.id)} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Trash2 className="h-4 w-4 text-red-400" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && <ProductFormModal product={editing} onClose={() => { setShowForm(false); setEditing(null) }} onSaved={() => { setShowForm(false); setEditing(null); load() }} />}
    </div>
  )
}

function ProductFormModal({ product, onClose, onSaved }: { product: Product | null; onClose: () => void; onSaved: () => void }) {
  const { toast } = useToast()
  const [form, setForm] = useState({
    nombre: product?.nombre ?? '',
    descripcion: product?.descripcion ?? '',
    precio: product?.precio ?? 0,
    categoria: product?.categoria ?? 'electronica',
    stock: product?.stock ?? 0,
    imagenes: product?.imagenes?.join(', ') ?? '',
    vendedor: product?.vendedor ?? '',
    estado: product?.estado ?? 'publicado',
  })

  const set = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const data = { ...form, precio: Number(form.precio), stock: Number(form.stock), imagenes: form.imagenes ? form.imagenes.split(',').map(s => s.trim()).filter(Boolean) : [] }
    if (product) {
      await productService.update(product.id, data)
      toast('Producto actualizado')
    } else {
      await productService.create(data as any)
      toast('Producto publicado ✓')
    }
    onSaved()
  }

  const CATS = [['electronica','Electrónica'],['hogar','Hogar'],['moda','Moda'],['deportes','Deportes'],['tecnologia','Tecnología'],['belleza','Belleza'],['juguetes','Juguetes'],['libros','Libros'],['mascotas','Mascotas'],['automotor','Automotor'],['otros','Otros']]
  const field = "flex h-10 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh] animate-fade-in">
        <div className="flex items-center justify-between p-5 border-b dark:border-gray-800">
          <h2 className="font-bold text-lg">{product ? 'Editar producto' : 'Nuevo producto'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {[['nombre','Nombre *','text'],['vendedor','Vendedor *','text'],['precio','Precio *','number'],['stock','Stock *','number']].map(([k,l,t]) => (
            <div key={k}>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">{l}</label>
              <input type={t} value={(form as any)[k]} onChange={e => set(k, e.target.value)} required className={field} />
            </div>
          ))}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Categoría</label>
            <select value={form.categoria} onChange={e => set('categoria', e.target.value)} className={field}>
              {CATS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Descripción</label>
            <textarea value={form.descripcion} onChange={e => set('descripcion', e.target.value)} rows={3} className={field + ' h-auto py-2'} />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">URLs de imágenes (separadas por coma)</label>
            <input value={form.imagenes} onChange={e => set('imagenes', e.target.value)} className={field} placeholder="https://..." />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 border border-gray-200 dark:border-gray-700 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Cancelar</button>
            <button type="submit" className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-xl font-bold transition-colors">{product ? 'Guardar' : 'Publicar'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
