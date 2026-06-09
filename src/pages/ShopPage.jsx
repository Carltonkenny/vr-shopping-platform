import { Suspense } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShopScene } from '@/components/shop/ShopScene'
import { ProductDetailModal } from '@/components/product/ProductDetailModal'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { CartIcon } from '@/components/ui/CartIcon'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { useShops } from '@/hooks/useShops'
import { useProducts } from '@/hooks/useProducts'
import { useShopStore } from '@/store/shopStore'
import { useUiStore } from '@/store/uiStore'

export default function ShopPage() {
  const { shopId } = useParams()
  const navigate = useNavigate()
  const { shops, isLoading: shopsLoading, error: shopsError } = useShops()
  const { products, isLoading: productsLoading, error: productsError } = useProducts(shopId)
  const exitShop = useShopStore((state) => state.exitShop)
  const selectedProduct = useUiStore((state) => state.selectedProduct)

  const shop = shops.find((s) => s.id === shopId)

  if (shopsError || productsError) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <ErrorMessage message={shopsError?.message || productsError?.message} />
      </div>
    )
  }

  if (!shop && !shopsLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center">
        <p className="text-gray-400 text-lg mb-2">Shop not found</p>
        <button onClick={() => navigate('/lobby')} className="text-indigo-400 hover:text-indigo-300 text-sm">Return to Mall</button>
      </div>
    )
  }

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
      <button
        onClick={handleExit}
        className="absolute top-4 left-4 z-30 px-4 py-2 bg-gray-900/80 backdrop-blur border border-gray-700 text-gray-300 hover:text-white rounded-lg transition-colors text-sm"
      >
        Exit Shop
      </button>

      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 px-4 py-2 bg-gray-900/80 backdrop-blur border border-gray-700 rounded-lg">
        <span className="text-white font-medium text-sm">{shop.name}</span>
        <span className="text-gray-500 text-xs ml-2">{shop.theme}</span>
      </div>

      <div className="absolute top-4 right-4 z-30">
        <CartIcon />
      </div>

      <ProductDetailModal />

      <div className="absolute inset-0 transition-opacity duration-300" style={selectedProduct ? { pointerEvents: 'none', opacity: 0.4 } : {}}>
        <ErrorBoundary>
          <Suspense fallback={<LoadingSpinner />}>
            <ShopScene shopColor={shop.color} shopName={shop.name} shopTheme={shop.theme} products={productsLoading ? [] : products} />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  )
}
