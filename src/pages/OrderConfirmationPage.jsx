import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getOrderById } from '@/services/orderService'
import { formatCurrency } from '@/utils/formatCurrency'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/utils/constants'
import { NavigationBar } from '@/components/ui/NavigationBar'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'

export default function OrderConfirmationPage() {
  const { orderId } = useParams()
  const { data: order, isLoading, error } = useQuery({
    queryKey: ['orders', 'detail', orderId],
    queryFn: () => getOrderById(orderId),
    enabled: !!orderId,
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950">
        <NavigationBar />
        <LoadingSpinner />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950">
        <NavigationBar />
        <div className="max-w-2xl mx-auto px-6 py-10">
          <ErrorMessage message={error.message} />
        </div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-950">
        <NavigationBar />
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Order Not Found</h1>
          <Link to="/lobby" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Go to Mall &rarr;
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <NavigationBar />
      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <div className="text-green-400 text-5xl mb-4">&#10003;</div>
          <h1 className="text-2xl font-bold text-white mb-2">Order Confirmed!</h1>
          <p className="text-gray-400">Thank you for your purchase</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400 text-sm">Order ID</span>
            <span className="text-white font-mono text-sm">{order.id.substring(0, 8)}...</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400 text-sm">Date</span>
            <span className="text-white text-sm">
              {new Date(order.created_at).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">Status</span>
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${ORDER_STATUS_COLORS[order.status]}`}>
              {ORDER_STATUS_LABELS[order.status]}
            </span>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">Items Ordered</h2>
          <div className="space-y-3">
            {(order.order_items || []).map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-gray-300">
                  {item.product_name}
                  <span className="text-gray-500 ml-1">&times;{item.quantity}</span>
                </span>
                <span className="text-gray-400">
                  {formatCurrency(item.price_at_purchase * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 mt-4 pt-4 flex justify-between">
            <span className="text-white font-semibold">Total</span>
            <span className="text-xl font-bold text-indigo-400">{formatCurrency(order.total)}</span>
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/lobby"
            className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
