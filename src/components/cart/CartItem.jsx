import { useCartStore } from '@/store/cartStore'
import { formatCurrency } from '@/utils/formatCurrency'

export function CartItem({ item }) {
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const subtotal = item.product.price * item.quantity

  return (
    <div className="flex items-center gap-4 bg-gray-800/50 rounded-lg p-3">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{item.product.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">{formatCurrency(item.product.price)} each</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          className="w-7 h-7 rounded bg-gray-700 text-gray-300 hover:bg-gray-600 flex items-center justify-center text-sm"
        >
          -
        </button>
        <span className="text-sm text-white w-6 text-center">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          className="w-7 h-7 rounded bg-gray-700 text-gray-300 hover:bg-gray-600 flex items-center justify-center text-sm"
        >
          +
        </button>
      </div>

      <div className="text-right min-w-[70px]">
        <p className="text-sm font-semibold text-white">{formatCurrency(subtotal)}</p>
        <button
          onClick={() => removeItem(item.product.id)}
          className="text-xs text-red-400 hover:text-red-300 mt-0.5"
        >
          Remove
        </button>
      </div>
    </div>
  )
}
