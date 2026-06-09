import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { CartIcon } from '@/components/ui/CartIcon'
import { CartDrawer } from '@/components/cart/CartDrawer'

export function NavigationBar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await signOut()
    } catch {
      // signOut failed silently — user can retry
    }
    navigate('/login')
  }

  return (
    <>
      <nav className="bg-gray-900 border-b border-gray-800 px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/lobby" className="text-xl font-bold text-white hover:text-indigo-300 transition-colors">VR Shop</Link>
          <span className="text-xs bg-indigo-600/30 text-indigo-300 px-2 py-0.5 rounded-full font-medium">
            Beta
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/profile/orders" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">My Orders</Link>
        </div>

        <div className="flex items-center gap-4">
          <CartIcon />
          {user && (
            <span className="text-sm text-gray-400">
              {user.email}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
    <CartDrawer />
    </>
  )
}
