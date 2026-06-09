import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export function AdminNav() {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await signOut()
    } catch {
      // signOut failed silently
    }
    navigate('/login')
  }

  const linkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-gray-400 hover:text-white hover:bg-gray-800'
    }`

  return (
    <div className="w-64 min-h-screen bg-gray-900 border-r border-gray-800 flex flex-col">
      <div className="px-6 py-5 border-b border-gray-800">
        <h1 className="text-lg font-bold text-white">Admin Panel</h1>
        <p className="text-xs text-gray-500 mt-0.5">VR Shop Management</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        <NavLink to="/admin/dashboard" className={linkClass} end>
          Dashboard
        </NavLink>
        <NavLink to="/admin/shops" className={linkClass}>
          Shops
        </NavLink>
        <NavLink to="/admin/products" className={linkClass}>
          Products
        </NavLink>
        <NavLink to="/admin/orders" className={linkClass}>
          Orders
        </NavLink>
      </nav>

      <div className="px-3 py-4 border-t border-gray-800">
        <NavLink to="/lobby" className="block px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors mb-1">
          Back to Mall
        </NavLink>
        <button
          onClick={handleLogout}
          className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-gray-800 rounded-lg transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}
