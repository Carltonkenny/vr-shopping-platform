import { useState } from 'react'
import { useAdmin } from '@/hooks/useAdmin'
import { AdminNav } from '@/components/admin/AdminNav'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { validateProductForm } from '@/utils/validators'
import { formatCurrency } from '@/utils/formatCurrency'

function ProductFormModal({ product, shops, onClose, onSave, isSaving }) {
  const [shopId, setShopId] = useState(product?.shops?.id ?? (shops[0]?.id ?? ''))
  const [name, setName] = useState(product?.name ?? '')
  const [description, setDescription] = useState(product?.description ?? '')
  const [price, setPrice] = useState(product?.price ?? '')
  const [stock, setStock] = useState(product?.stock ?? 100)
  const [shelfPosition, setShelfPosition] = useState(product?.shelf_position ?? 1)
  const [imageUrl, setImageUrl] = useState(product?.image_url ?? '')
  const [errors, setErrors] = useState({})

  const handleSave = () => {
    const validationErrors = validateProductForm({
      shopId,
      name,
      description,
      price: Number(price),
      stock: Number(stock),
      shelfPosition: Number(shelfPosition),
    })
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSave({
      shopId,
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      stock: Number(stock),
      shelfPosition: Number(shelfPosition),
      imageUrl: imageUrl.trim(),
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 overflow-y-auto">
      <div className="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-md mx-4 p-6 my-8">
        <h2 className="text-lg font-semibold text-white mb-4">
          {product ? 'Edit Product' : 'Add Product'}
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Shop</label>
            <select value={shopId} onChange={(e) => setShopId(e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm">
              {shops.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            {errors.shopId && <p className="text-red-400 text-xs mt-1">{errors.shopId}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm" />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm resize-none" />
            {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Price (INR)</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm" />
              {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Stock</label>
              <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm" />
              {errors.stock && <p className="text-red-400 text-xs mt-1">{errors.stock}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Shelf Position (1-12)</label>
            <input type="number" min={1} max={12} value={shelfPosition} onChange={(e) => setShelfPosition(e.target.value)} className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm" />
            {errors.shelfPosition && <p className="text-red-400 text-xs mt-1">{errors.shelfPosition}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Image URL</label>
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm" />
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

export default function AdminProductsPage() {
  const { products, shops, isLoading, error, createProduct, updateProduct, deleteProduct, isCreatingProduct, isUpdatingProduct } = useAdmin()
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  if (isLoading) {
    return <div className="flex min-h-screen bg-gray-950"><AdminNav /><div className="flex-1"><LoadingSpinner /></div></div>
  }

  if (error) {
    return <div className="flex min-h-screen bg-gray-950"><AdminNav /><div className="flex-1 p-8"><ErrorMessage message={error.message} /></div></div>
  }

  const handleCreate = (productData) => createProduct(productData)
  const handleUpdate = (productData) => {
    updateProduct({ productId: editingProduct.id, updates: productData })
    setEditingProduct(null)
  }
  const handleDelete = (productId) => {
    if (window.confirm('Delete this product permanently?')) {
      deleteProduct(productId)
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-950">
      <AdminNav />
      <div className="flex-1 p-8 overflow-x-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <button onClick={() => setShowForm(true)} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium">
            Add Product
          </button>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-gray-500 border-b border-gray-800">
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Shop</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Stock</th>
                <th className="px-6 py-3 font-medium">Shelf</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-gray-800/50">
                  <td className="px-6 py-3">
                    <p className="text-white font-medium">{product.name}</p>
                    <p className="text-gray-600 text-xs truncate max-w-[200px]">{product.description}</p>
                  </td>
                  <td className="px-6 py-3 text-gray-400">{product.shops?.name ?? '—'}</td>
                  <td className="px-6 py-3 text-gray-300">{formatCurrency(product.price)}</td>
                  <td className="px-6 py-3">
                    <span className={product.stock > 0 ? 'text-gray-300' : 'text-red-400'}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-gray-500">{product.shelf_position}</td>
                  <td className="px-6 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => setEditingProduct(product)} className="text-xs text-indigo-400 hover:text-indigo-300">Edit</button>
                      <button onClick={() => handleDelete(product.id)} className="text-xs text-red-400 hover:text-red-300">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <ProductFormModal product={null} shops={shops} onClose={() => setShowForm(false)} onSave={handleCreate} isSaving={isCreatingProduct} />
      )}
      {editingProduct && (
        <ProductFormModal product={editingProduct} shops={shops} onClose={() => setEditingProduct(null)} onSave={handleUpdate} isSaving={isUpdatingProduct} />
      )}
    </div>
  )
}
