import { useState } from 'react'
import { useAdmin } from '@/hooks/useAdmin'
import { AdminNav } from '@/components/admin/AdminNav'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { validateShopForm } from '@/utils/validators'

function ShopFormModal({ shop, onClose, onSave, isSaving }) {
  const [name, setName] = useState(shop?.name ?? '')
  const [theme, setTheme] = useState(shop?.theme ?? '')
  const [description, setDescription] = useState(shop?.description ?? '')
  const [color, setColor] = useState(shop?.color ?? '#1a1a2e')
  const [errors, setErrors] = useState({})

  const handleSave = () => {
    const validationErrors = validateShopForm({ name, theme, description, color })
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSave({ name: name.trim(), theme: theme.trim(), description: description.trim(), color })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-md mx-4 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">
          {shop ? 'Edit Shop' : 'Add Shop'}
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm" />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Theme</label>
            <input value={theme} onChange={(e) => setTheme(e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm" />
            {errors.theme && <p className="text-red-400 text-xs mt-1">{errors.theme}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm resize-none" />
            {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Color</label>
            <div className="flex gap-2 items-center">
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-9 w-9 rounded border border-gray-700 bg-transparent cursor-pointer" />
              <input value={color} onChange={(e) => setColor(e.target.value)} className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm font-mono" />
            </div>
            {errors.color && <p className="text-red-400 text-xs mt-1">{errors.color}</p>}
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 px-4 py-2 border border-gray-700 text-gray-300 hover:bg-gray-800 rounded-lg text-sm">Cancel</button>
          <button onClick={handleSave} disabled={isSaving} className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm disabled:opacity-50">{isSaving ? 'Saving...' : 'Save'}</button>
        </div>
      </div>
    </div>
  )
}

export default function AdminShopsPage() {
  const { shops, isLoading, error, createShop, updateShop, isCreatingShop, isUpdatingShop } = useAdmin()
  const [showForm, setShowForm] = useState(false)
  const [editingShop, setEditingShop] = useState(null)

  const handleDelete = (shopId) => {
    if (window.confirm('Deactivate this shop? It will be hidden from users.')) {
      updateShop({ shopId, updates: { is_active: false } })
    }
  }

  const handleReactivate = (shopId) => {
    updateShop({ shopId, updates: { is_active: true } })
  }

  if (isLoading) {
    return <div className="flex min-h-screen bg-gray-950"><AdminNav /><div className="flex-1"><LoadingSpinner /></div></div>
  }

  if (error) {
    return <div className="flex min-h-screen bg-gray-950"><AdminNav /><div className="flex-1 p-8"><ErrorMessage message={error.message} /></div></div>
  }

  const handleCreate = (shopData) => createShop(shopData)
  const handleUpdate = (shopData) => {
    updateShop({ shopId: editingShop.id, updates: shopData })
    setEditingShop(null)
  }

  return (
    <div className="flex min-h-screen bg-gray-950">
      <AdminNav />
      <div className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Shops</h1>
          <button onClick={() => setShowForm(true)} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium">
            Add Shop
          </button>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          {shops.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">No shops yet. Click "Add Shop" to create one.</p>
            </div>
          ) : (
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-gray-500 border-b border-gray-800">
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Theme</th>
                <th className="px-6 py-3 font-medium">Color</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shops.map((shop) => (
                <tr key={shop.id} className="border-b border-gray-800/50">
                  <td className="px-6 py-3 text-white font-medium">{shop.name}</td>
                  <td className="px-6 py-3 text-gray-400">{shop.theme}</td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: shop.color }} />
                      <span className="text-gray-500 font-mono text-xs">{shop.color}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${shop.is_active ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}`}>
                      {shop.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingShop(shop)}
                        className="text-xs text-indigo-400 hover:text-indigo-300"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => updateShop({ shopId: shop.id, updates: { is_active: !shop.is_active } })}
                        className="text-xs text-gray-400 hover:text-white"
                      >
                        {shop.is_active ? 'Deactivate' : 'Activate'}
                      </button>
                      {!shop.is_active && (
                        <button onClick={() => handleDelete(shop.id)} className="text-xs text-red-400 hover:text-red-300">Delete</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          )}
        </div>
      </div>

      {showForm && (
        <ShopFormModal shop={null} onClose={() => setShowForm(false)} onSave={handleCreate} isSaving={isCreatingShop} />
      )}
      {editingShop && (
        <ShopFormModal shop={editingShop} onClose={() => setEditingShop(null)} onSave={handleUpdate} isSaving={isUpdatingShop} />
      )}
    </div>
  )
}
