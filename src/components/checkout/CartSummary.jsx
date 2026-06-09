import { useCartStore } from '@/store/cartStore'
import { formatCurrency } from '@/utils/formatCurrency'

export function CartSummary() {
  const items = useCartStore((state) => state.items)
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  if (items.length === 0) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Order Summary</h2>
        <p className="text-gray-500 text-sm">Your cart is empty</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Order Summary</h2>
      <div className="space-y-3 mb-4">
        {items.map((item) => (
          <div key={item.product.id} className="flex justify-between text-sm">
            <span className="text-gray-300">
              {item.product.name}
              <span className="text-gray-500 ml-1">&times;{item.quantity}</span>
            </span>
            <span className="text-gray-400">
              {formatCurrency(item.product.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-800 pt-4 flex justify-between">
        <span className="text-white font-semibold">Total</span>
        <span className="text-xl font-bold text-indigo-400">{formatCurrency(total)}</span>
      </div>
    </div>
  )
}
