import { useCartStore } from '@/store/cartStore'
import { useUiStore } from '@/store/uiStore'
import { formatCurrency } from '@/utils/formatCurrency'

export function ProductDetailModal() {
  const selectedProduct = useUiStore((state) => state.selectedProductId)
  const clearSelectedProduct = useUiStore((state) => state.clearSelectedProduct)
  const addItem = useCartStore((state) => state.addItem)

  if (!selectedProduct) return null

  const product = selectedProduct

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-md mx-4 overflow-hidden shadow-2xl">
        {/* Image area */}
        <div className="h-48 bg-gray-800 flex items-center justify-center">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="max-h-full max-w-full object-contain p-4"
            />
          ) : (
            <div className="text-gray-600 text-6xl">&#9633;</div>
          )}
        </div>

        {/* Details */}
        <div className="p-6">
          <h2 className="text-xl font-bold text-white mb-1">{product.name}</h2>
          <p className="text-2xl font-bold text-indigo-400 mb-3">
            {formatCurrency(product.price)}
          </p>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex gap-3">
            <button
              onClick={clearSelectedProduct}
              className="flex-1 px-4 py-2.5 border border-gray-700 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors text-sm font-medium"
            >
              Close
            </button>
            <button
              onClick={() => {
                addItem(product)
                clearSelectedProduct()
              }}
              className="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors text-sm font-medium"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
