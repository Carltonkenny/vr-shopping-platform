import { useUiStore } from '@/store/uiStore'
import { useCartStore } from '@/store/cartStore'
import { useNavigate } from 'react-router-dom'
import { CartItem } from './CartItem'
import { formatCurrency } from '@/utils/formatCurrency'

export function CartDrawer() {
  const isCartOpen = useUiStore((state) => state.isCartOpen)
  const toggleCart = useUiStore((state) => state.toggleCart)
  const items = useCartStore((state) => state.items)
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const navigate = useNavigate()

  if (!isCartOpen) return null

  const handleCheckout = () => {
    toggleCart()
    navigate('/checkout')
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50"
        onClick={toggleCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-gray-900 border-l border-gray-800 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="text-lg font-semibold text-white">Your Cart</h2>
          <button
            onClick={toggleCart}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Your cart is empty</p>
              <p className="text-gray-600 text-sm mt-1">Browse a shop to add items</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-800 px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Total</span>
              <span className="text-xl font-bold text-white">{formatCurrency(total)}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}
