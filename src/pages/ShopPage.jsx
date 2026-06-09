import { Suspense } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShopScene } from '@/components/shop/ShopScene'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { useShops } from '@/hooks/useShops'
import { useShopStore } from '@/store/shopStore'

export default function ShopPage() {
  const { shopId } = useParams()
  const navigate = useNavigate()
  const { shops } = useShops()
  const setCurrentShop = useShopStore((state) => state.setCurrentShop)
  const exitShop = useShopStore((state) => state.exitShop)

  const shop = shops.find((s) => s.id === shopId)

  if (!shop) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  const handleExit = () => {
    exitShop()
    navigate('/lobby')
  }

  return (
    <div className="relative w-full h-screen bg-gray-950 overflow-hidden">
      {/* Exit button overlay */}
      <button
        onClick={handleExit}
        className="absolute top-4 left-4 z-10 px-4 py-2 bg-gray-900/80 backdrop-blur border border-gray-700 text-gray-300 hover:text-white rounded-lg transition-colors text-sm"
      >
        Exit Shop
      </button>

      {/* Shop name overlay */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 bg-gray-900/80 backdrop-blur border border-gray-700 rounded-lg">
        <span className="text-white font-medium text-sm">{shop.name}</span>
        <span className="text-gray-500 text-xs ml-2">{shop.theme}</span>
      </div>

      {/* 3D Canvas */}
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <ShopScene shopColor={shop.color} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}
