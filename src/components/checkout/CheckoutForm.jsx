import { useState } from 'react'
import { validateCheckoutForm } from '@/utils/validators'

export function CheckoutForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateCheckoutForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit(formData)
  }

  const inputClass = (field) =>
    `w-full px-4 py-2.5 bg-gray-800 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
      errors[field] ? 'border-red-500' : 'border-gray-700'
    }`

  return (
    <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h2 className="text-lg font-semibold text-white mb-6">Shipping Details</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Full Name</label>
          <input
            type="text"
            value={formData.fullName}
            onChange={handleChange('fullName')}
            placeholder="Enter full name"
            className={inputClass('fullName')}
          />
          {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={handleChange('email')}
            placeholder="you@example.com"
            className={inputClass('email')}
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Address</label>
          <input
            type="text"
            value={formData.address}
            onChange={handleChange('address')}
            placeholder="Street address"
            className={inputClass('address')}
          />
          {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">City</label>
            <input
              type="text"
              value={formData.city}
              onChange={handleChange('city')}
              placeholder="City"
              className={inputClass('city')}
            />
            {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Pincode</label>
            <input
              type="text"
              value={formData.pincode}
              onChange={handleChange('pincode')}
              placeholder="6-digit code"
              maxLength={6}
              className={inputClass('pincode')}
            />
            {errors.pincode && <p className="text-red-400 text-xs mt-1">{errors.pincode}</p>}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
        >
          {isLoading ? 'Processing...' : 'Confirm Purchase'}
        </button>
      </div>
    </form>
  )
}
