import { useNavigate } from 'react-router-dom'
import { useShopStore } from '@/store/shopStore'

export function ShopCard({ shop }) {
  const setCurrentShop = useShopStore((state) => state.setCurrentShop)
  const navigate = useNavigate()

  const handleEnter = () => {
    setCurrentShop(shop.id)
    navigate(`/shop/${shop.id}`)
  }

  return (
    <button
      onClick={handleEnter}
      className="group relative bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-600 transition-all duration-300 hover:scale-[1.02] text-left w-full"
    >
      <div
        className="h-24 transition-opacity group-hover:opacity-90"
        style={{ backgroundColor: shop.color }}
      />

      <div className="p-5">
        <h3 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors">
          {shop.name}
        </h3>
        <p className="text-sm text-gray-500 mt-1">{shop.theme}</p>
        <p className="text-xs text-gray-600 mt-2 line-clamp-2">{shop.description}</p>

        <div className="mt-4 flex items-center gap-1 text-sm text-indigo-400">
          Enter Shop
          <span className="group-hover:translate-x-1 transition-transform inline-block">&rarr;</span>
        </div>
      </div>
    </button>
  )
}
