import { useAdmin } from '@/hooks/useAdmin'
import { AdminNav } from '@/components/admin/AdminNav'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { formatCurrency } from '@/utils/formatCurrency'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/utils/constants'

export default function AdminOrdersPage() {
  const { orders, isLoading, error } = useAdmin()

  if (isLoading) {
    return <div className="flex min-h-screen bg-gray-950"><AdminNav /><div className="flex-1"><LoadingSpinner /></div></div>
  }

  if (error) {
    return <div className="flex min-h-screen bg-gray-950"><AdminNav /><div className="flex-1 p-8"><ErrorMessage message={error.message} /></div></div>
  }

  return (
    <div className="flex min-h-screen bg-gray-950">
      <AdminNav />
      <div className="flex-1 p-8 overflow-x-auto">
        <h1 className="text-2xl font-bold text-white mb-8">Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
            <p className="text-gray-500">No orders placed yet</p>
          </div>
        ) : (
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-gray-500 border-b border-gray-800">
                  <th className="px-6 py-3 font-medium">Order ID</th>
                  <th className="px-6 py-3 font-medium">Customer</th>
                  <th className="px-6 py-3 font-medium">Email</th>
                  <th className="px-6 py-3 font-medium">Items</th>
                  <th className="px-6 py-3 font-medium">Total</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-800/50">
                    <td className="px-6 py-3 text-white font-mono text-xs">{order.id.substring(0, 8)}...</td>
                    <td className="px-6 py-3 text-gray-300">{order.full_name}</td>
                    <td className="px-6 py-3 text-gray-500 text-xs">{order.email}</td>
                    <td className="px-6 py-3 text-gray-400">{order.order_items?.length ?? 0}</td>
                    <td className="px-6 py-3 text-gray-300 font-medium">{formatCurrency(order.total)}</td>
                    <td className="px-6 py-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${ORDER_STATUS_COLORS[order.status]}`}>
                        {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-gray-500 text-xs">
                      {new Date(order.created_at).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
