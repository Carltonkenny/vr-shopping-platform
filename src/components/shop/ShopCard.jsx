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
      className="group relative bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-600 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-500/5 text-left w-full"
    >
      <div
        className="h-28 relative overflow-hidden transition-all group-hover:h-8"
      >
        <div
          className="absolute inset-0 transition-opacity group-hover:opacity-90"
          style={{ backgroundColor: shop.color }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
        <div className="absolute bottom-3 left-5 right-5">
          <h3 className="text-xl font-bold text-white group-hover:text-lg transition-all">
            {shop.name}
          </h3>
          <p className="text-sm text-gray-300/80">{shop.theme}</p>
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm text-gray-300 leading-relaxed italic border-l-2 border-gray-700 pl-3 group-hover:border-indigo-500 transition-colors">
          "{shop.description}"
        </p>

        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-indigo-400 group-hover:text-indigo-300 transition-colors">
          Enter Shop
          <span className="group-hover:translate-x-1.5 transition-transform inline-block">&rarr;</span>
        </div>
      </div>
    </button>
  )
}
