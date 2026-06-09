import { Html } from '@react-three/drei'
import { useUiStore } from '@/store/uiStore'
import { SHELF_POSITIONS } from '@/utils/constants'
import { formatCurrency } from '@/utils/formatCurrency'

export function ProductOnShelf({ product }) {
  const setSelectedProduct = useUiStore((state) => state.setSelectedProduct)
  const position = SHELF_POSITIONS[product.shelf_position] ?? SHELF_POSITIONS[1]

  return (
    <Html position={position} center distanceFactor={6}>
      <div
        onClick={() => setSelectedProduct(product)}
        style={{ cursor: 'pointer' }}
        className="bg-white rounded-lg shadow-lg p-2 w-24 text-center hover:scale-105 transition-transform"
      >
        {product.image_url && (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-12 h-12 object-contain mx-auto mb-1 rounded"
          />
        )}
        <p className="text-xs font-semibold text-gray-800 truncate">{product.name}</p>
        <p className="text-xs text-indigo-600 font-bold">{formatCurrency(product.price)}</p>
      </div>
    </Html>
  )
}
