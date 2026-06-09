import { useAdmin } from '@/hooks/useAdmin'
import { AdminNav } from '@/components/admin/AdminNav'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { formatCurrency } from '@/utils/formatCurrency'
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/utils/constants'

export default function AdminDashboardPage() {
  const { shops, products, orders, isLoading, error } = useAdmin()

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gray-950">
        <AdminNav />
        <div className="flex-1"><LoadingSpinner /></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen bg-gray-950">
        <AdminNav />
        <div className="flex-1 p-8"><ErrorMessage message={error.message} /></div>
      </div>
    )
  }

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total), 0)
  const confirmedOrders = orders.filter((o) => o.status === 'confirmed').length

  const stats = [
    { label: 'Total Shops', value: shops.length, color: 'text-indigo-400' },
    { label: 'Total Products', value: products.length, color: 'text-green-400' },
    { label: 'Total Orders', value: orders.length, color: 'text-blue-400' },
    { label: 'Revenue', value: formatCurrency(totalRevenue), color: 'text-yellow-400' },
  ]

  return (
    <div className="flex min-h-screen bg-gray-950">
      <AdminNav />
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-white mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Orders</h2>
          {orders.length === 0 ? (
            <p className="text-gray-500 text-sm">No orders yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="text-gray-500 border-b border-gray-800">
                    <th className="pb-3 font-medium">Order</th>
                    <th className="pb-3 font-medium">Customer</th>
                    <th className="pb-3 font-medium">Total</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 10).map((order) => (
                    <tr key={order.id} className="border-b border-gray-800/50">
                      <td className="py-3 text-white font-mono text-xs">{order.id.substring(0, 8)}...</td>
                      <td className="py-3 text-gray-400">{order.full_name}</td>
                      <td className="py-3 text-gray-300">{formatCurrency(order.total)}</td>
                      <td className="py-3">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${ORDER_STATUS_COLORS[order.status]}`}>
                          {ORDER_STATUS_LABELS[order.status]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
