import { useNavigate, Link } from 'react-router-dom'
import { LoginForm } from '@/components/auth/LoginForm'

export default function LoginPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">VR Shop</h1>
          <p className="text-gray-400">Sign in to enter the virtual mall</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl">
          <h2 className="text-lg font-semibold text-white mb-6">Sign In</h2>
          <LoginForm onSuccess={() => navigate('/lobby')} />
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Create one
          </Link>
        </p>
      </div>
    </div>
  )
}
