import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@/hooks/useAuth'
import { useCartStore } from '@/store/cartStore'
import { createOrder } from '@/services/orderService'
import { CartSummary } from '@/components/checkout/CartSummary'
import { CheckoutForm } from '@/components/checkout/CheckoutForm'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { NavigationBar } from '@/components/ui/NavigationBar'

export default function CheckoutPage() {
  const { user } = useAuth()
  const items = useCartStore((state) => state.items)
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const clearCart = useCartStore((state) => state.clearCart)
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950">
        <NavigationBar />
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Your cart is empty</h1>
          <p className="text-gray-400 mb-6">Add some items before checking out.</p>
          <Link to="/lobby" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Go to Mall &rarr;
          </Link>
        </div>
      </div>
    )
  }

  const handleSubmit = async (formData) => {
    setError('')
    if (!user) {
      setError('Your session has expired. Please sign in again.')
      return
    }
    setIsSubmitting(true)

    try {
      const order = await createOrder(
        {
          userId: user.id,
          fullName: formData.fullName,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          pincode: formData.pincode,
          total,
        },
        items
      )

      clearCart()
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      navigate(`/order/${order.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <NavigationBar />
      <div className="max-w-5xl mx-auto px-6 py-10">
        <Link to="/lobby" className="text-gray-400 hover:text-white text-sm inline-block mb-6">&larr; Continue Shopping</Link>
        <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>

        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <CheckoutForm onSubmit={handleSubmit} isLoading={isSubmitting} />
          <CartSummary />
        </div>
      </div>
    </div>
  )
}
