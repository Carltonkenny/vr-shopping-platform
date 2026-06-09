import { useShops } from '@/hooks/useShops'
import { ShopCard } from '@/components/shop/ShopCard'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { NavigationBar } from '@/components/ui/NavigationBar'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'

export default function MallLobbyPage() {
  const { shops, isLoading, error } = useShops()

  return (
    <div className="min-h-screen bg-gray-950">
      <NavigationBar />

      <CartDrawer />

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Welcome to the Mall</h1>
          <p className="text-gray-400 mt-2">Choose a shop to enter and start browsing in 3D</p>
        </div>

        {isLoading && <LoadingSpinner />}

        {error && <ErrorMessage message={error.message} />}

        {!isLoading && !error && shops.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No shops available right now.</p>
            <p className="text-gray-600 text-sm mt-1">Check back later.</p>
          </div>
        )}

        {!isLoading && !error && shops.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
