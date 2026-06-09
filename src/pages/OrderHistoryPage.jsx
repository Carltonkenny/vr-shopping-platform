import { Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useOrders } from '@/hooks/useOrders'
import { NavigationBar } from '@/components/ui/NavigationBar'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { formatCurrency } from '@/utils/formatCurrency'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/utils/constants'

export default function OrderHistoryPage() {
  const { user } = useAuth()
  const { orders, isLoading, error } = useOrders(user?.id)

  return (
    <div className="min-h-screen bg-gray-950">
      <NavigationBar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <Link to="/lobby" className="text-gray-400 hover:text-white text-sm inline-block mb-6">&larr; Back to Mall</Link>
        <h1 className="text-2xl font-bold text-white mb-8">My Orders</h1>

        {isLoading && <LoadingSpinner />}

        {error && <ErrorMessage message={error.message} />}

        {!isLoading && !error && orders.length === 0 && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
            <p className="text-gray-400 text-lg mb-2">No orders yet</p>
            <p className="text-gray-600 text-sm">Browse a shop and place your first order.</p>
          </div>
        )}

        {!isLoading && !error && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-white font-mono text-sm">#{order.id.substring(0, 8)}</span>
                    <span className="text-gray-600 text-xs ml-3">
                      {new Date(order.created_at).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${ORDER_STATUS_COLORS[order.status]}`}>
                    {ORDER_STATUS_LABELS[order.status]}
                  </span>
                </div>

                <div className="space-y-1 mb-3">
                  {order.order_items?.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-300">
                        {item.product_name}
                        <span className="text-gray-600 ml-1">&times;{item.quantity}</span>
                      </span>
                      <span className="text-gray-500">{formatCurrency(item.price_at_purchase * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-800 pt-3 flex justify-between">
                  <span className="text-gray-400 text-sm">{order.order_items?.length ?? 0} item{order.order_items?.length !== 1 ? 's' : ''}</span>
                  <span className="text-white font-bold">{formatCurrency(order.total)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
