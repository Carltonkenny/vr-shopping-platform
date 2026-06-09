import { Html } from '@react-three/drei'
import { useUiStore } from '@/store/uiStore'
import { SHELF_POSITIONS } from '@/utils/constants'
import { formatCurrency } from '@/utils/formatCurrency'

export function ProductOnShelf({ product }) {
  const setSelectedProduct = useUiStore((state) => state.setSelectedProduct)
  const position = SHELF_POSITIONS[product.shelf_position] ?? SHELF_POSITIONS[1]

  return (
    <Html position={position} center distanceFactor={8}>
      <div
        onClick={() => setSelectedProduct(product)}
        style={{ cursor: 'pointer' }}
        className="bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700 rounded-xl shadow-lg shadow-indigo-900/20 p-3 w-32 text-center hover:scale-110 hover:border-indigo-500/50 transition-all duration-200 group"
      >
        <div className="bg-gray-700/50 rounded-lg h-12 flex items-center justify-center mb-2 group-hover:bg-indigo-900/30 transition-colors">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="h-10 object-contain rounded" />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500 group-hover:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          )}
        </div>
        <p className="text-xs font-semibold text-gray-200 truncate group-hover:text-white transition-colors">
          {product.name}
        </p>
        <p className="text-xs text-indigo-400 font-bold mt-0.5 group-hover:text-indigo-300 transition-colors">
          {formatCurrency(product.price)}
        </p>
      </div>
    </Html>
  )
}
