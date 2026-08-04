import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useToast } from '@/context/ToastContext'

export function Cart() {
  const { items, removeFromCart, updateQty, clearCart, total } = useCart()
  const { toast } = useToast()

  if (items.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <ShoppingBag className="h-16 w-16 mx-auto text-gray-300 mb-4" />
      <h2 className="text-xl font-bold mb-2">Tu carrito está vacío</h2>
      <p className="text-gray-500 mb-6">Agregá productos para continuar</p>
      <Link to="/" className="bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors">Explorar productos</Link>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Carrito ({items.length})</h1>
        <button onClick={() => { clearCart(); toast('Carrito vaciado', 'info') }} className="text-sm text-red-500 hover:underline">Vaciar carrito</button>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3">
          {items.map(({ product, cantidad }) => (
            <div key={product.id} className="flex gap-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 animate-fade-in">
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-800 shrink-0">
                {product.imagenes?.[0] ? <img src={product.imagenes[0]} alt={product.nombre} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-2xl">🛍️</div>}
              </div>
              <div className="flex-1 min-w-0">
                <Link to={`/products/${product.id}`} className="font-semibold text-sm hover:text-orange-500 line-clamp-2">{product.nombre}</Link>
                <p className="text-xs text-gray-400 mt-0.5">{product.vendedor}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                    <button onClick={() => updateQty(product.id, cantidad - 1)} className="px-2.5 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"><Minus className="h-3 w-3" /></button>
                    <span className="px-3 text-sm font-semibold">{cantidad}</span>
                    <button onClick={() => updateQty(product.id, cantidad + 1)} className="px-2.5 py-1 hover:bg-gray-100 dark:hover:bg-gray-800"><Plus className="h-3 w-3" /></button>
                  </div>
                  <span className="font-bold text-orange-500">${(product.precio * cantidad).toLocaleString('es-AR')}</span>
                </div>
              </div>
              <button onClick={() => { removeFromCart(product.id); toast('Producto eliminado', 'error') }} className="text-gray-400 hover:text-red-500 transition-colors shrink-0"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 h-fit space-y-4">
          <h3 className="font-bold text-lg">Resumen</h3>
          <div className="space-y-2 text-sm">
            {items.map(({ product, cantidad }) => (
              <div key={product.id} className="flex justify-between text-gray-500">
                <span className="truncate flex-1 mr-2">{product.nombre} x{cantidad}</span>
                <span>${(product.precio * cantidad).toLocaleString('es-AR')}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-orange-500">${total.toLocaleString('es-AR')}</span>
          </div>
          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors" onClick={() => toast('¡Función de pago próximamente!', 'info')}>
            Finalizar compra
          </button>
        </div>
      </div>
    </div>
  )
}
