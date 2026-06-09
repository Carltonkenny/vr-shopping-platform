# IMPLEMENTATION.md — Implementation Patterns
# VR Shopping Platform
# Author: Carlton Kenny Nukathoti
# Version: 1.0
# Last Updated: 2026-06-08

---

## PURPOSE

This file defines HOW to implement recurring patterns in this codebase.
Agents must follow these patterns exactly.
Do not invent new patterns. Do not use patterns from other projects.
Every pattern here is the single correct way to do that thing in this project.

---

## PATTERN 01: Supabase Service Function

Every function that calls Supabase follows this exact structure.

```javascript
// src/services/productService.js

/**
 * Fetches all active products for a given shop.
 * @param {string} shopId - UUID of the shop
 * @returns {Promise<ProductType[]>}
 */
export async function getProductsByShop(shopId) {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, description, price, image_url, shelf_position')
    .eq('shop_id', shopId)
    .eq('is_active', true)
    .order('shelf_position', { ascending: true })

  if (error) {
    console.error('[getProductsByShop]', error.message)
    throw new Error(error.message)
  }

  return data
}
```

**Rules:**
- JSDoc comment on every exported function
- Destructure `{ data, error }` from Supabase response
- Check error BEFORE using data
- Log error with function name prefix in brackets
- Throw the error — let the hook handle it
- Never return null on error
- Never catch the error inside the service — throw it up

---

## PATTERN 02: TanStack Query Hook

Every hook that fetches data follows this structure.

```javascript
// src/hooks/useProducts.js

import { useQuery } from '@tanstack/react-query'
import { getProductsByShop } from '@/services/productService'

/**
 * Fetches products for a specific shop.
 * @param {string|undefined} shopId - UUID of the shop
 * @returns {{ products: ProductType[], isLoading: boolean, error: Error|null }}
 */
export function useProducts(shopId) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['products', 'byShop', shopId],
    queryFn: () => getProductsByShop(shopId),
    enabled: !!shopId,  // Do not run if shopId is undefined
    staleTime: 1000 * 60 * 5,  // 5 minutes
  })

  return {
    products: data ?? [],
    isLoading,
    error,
  }
}
```

**Rules:**
- Hook file exports one hook function
- Query key follows convention from ARCHITECTURE.md
- `enabled: !!param` pattern when param may be undefined
- Return renamed data (`products`, not `data`)
- Return `data ?? []` for array results (never undefined)
- Return `data ?? null` for single-item results

---

## PATTERN 03: TanStack Query Mutation Hook

For create, update, delete operations.

```javascript
// Inside useAdmin.js

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProduct } from '@/services/productService'

export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (productData) => createProduct(productData),
    onSuccess: () => {
      // Invalidate so tables re-fetch updated data
      queryClient.invalidateQueries({ queryKey: ['products', 'admin', 'all'] })
      queryClient.invalidateQueries({ queryKey: ['products', 'byShop'] })
    },
    onError: (error) => {
      console.error('[useCreateProduct]', error.message)
    },
  })
}
```

**Rules:**
- Always invalidate the correct query keys on success
- Always log error in onError
- Return the mutation object directly — do not wrap it
- Never invalidate `['products']` broadly — be specific

---

## PATTERN 04: Zustand Store

```javascript
// src/store/cartStore.js

import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [],

  addItem: (product) => {
    const existingItem = get().items.find(item => item.product.id === product.id)

    if (existingItem) {
      set(state => ({
        items: state.items.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }))
    } else {
      set(state => ({
        items: [...state.items, { product, quantity: 1 }]
      }))
    }
  },

  removeItem: (productId) => {
    set(state => ({
      items: state.items.filter(item => item.product.id !== productId)
    }))
  },

  clearCart: () => set({ items: [] }),

  get total() {
    return get().items.reduce(
      (sum, item) => sum + item.product.price * item.quantity, 0
    )
  },
}))
```

**Rules:**
- One store per file
- Export the hook directly (`useCartStore`, not the store object)
- Use `get()` inside actions when reading current state before setting
- Computed values as getters, not stored values
- Never mutate state directly — always use `set()`

---

## PATTERN 05: Protected Route Component

```javascript
// src/components/auth/ProtectedRoute.jsx

import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

/**
 * Wraps routes that require authentication.
 * Redirects to /login if no session exists.
 */
export function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth()

  if (isLoading) return <LoadingSpinner />
  if (!user) return <Navigate to="/login" replace />

  return children
}
```

```javascript
// src/components/auth/AdminRoute.jsx

import { Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

/**
 * Wraps routes that require admin role.
 * Redirects to /lobby if authenticated but not admin.
 */
export function AdminRoute({ children }) {
  const { user, role, isLoading } = useAuth()

  if (isLoading) return <LoadingSpinner />
  if (!user) return <Navigate to="/login" replace />
  if (role !== 'admin') return <Navigate to="/lobby" replace />

  return children
}
```

---

## PATTERN 06: React Three Fiber Component

```javascript
// src/components/shop/ShelfUnit.jsx

import { useRef } from 'react'

/**
 * Renders a single shelf unit using primitive geometries.
 * @param {Object} props
 * @param {[number, number, number]} props.position - World position [x, y, z]
 */
export function ShelfUnit({ position }) {
  const shelfColor = '#8B7355'
  const [x, y, z] = position

  return (
    <group position={[x, y, z]}>
      {/* Left upright */}
      <mesh position={[-0.9, 1, 0]}>
        <boxGeometry args={[0.1, 2, 0.4]} />
        <meshStandardMaterial color={shelfColor} />
      </mesh>

      {/* Right upright */}
      <mesh position={[0.9, 1, 0]}>
        <boxGeometry args={[0.1, 2, 0.4]} />
        <meshStandardMaterial color={shelfColor} />
      </mesh>

      {/* Shelf board */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[1.8, 0.08, 0.4]} />
        <meshStandardMaterial color={shelfColor} />
      </mesh>

      {/* Lower shelf board */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[1.8, 0.08, 0.4]} />
        <meshStandardMaterial color={shelfColor} />
      </mesh>
    </group>
  )
}
```

**Rules:**
- Use `<group>` to compose multiple meshes into one component
- Always use `<meshStandardMaterial>` — not phong, not basic
- Position is always a prop — never hardcoded inside the component
- Use JSDoc for position type annotation

---

## PATTERN 07: Product in 3D Scene (Drei Html overlay)

```javascript
// src/components/product/ProductOnShelf.jsx

import { Html } from '@react-three/drei'
import { useUiStore } from '@/store/uiStore'
import { SHELF_POSITIONS } from '@/utils/constants'
import { formatCurrency } from '@/utils/formatCurrency'

/**
 * Renders a product card at its 3D shelf position using Drei Html.
 * @param {Object} props
 * @param {ProductType} props.product
 */
export function ProductOnShelf({ product }) {
  const setSelectedProduct = useUiStore(state => state.setSelectedProduct)
  const position = SHELF_POSITIONS[product.shelf_position] ?? SHELF_POSITIONS[1]

  return (
    <Html position={position} center distanceFactor={6}>
      <div
        onClick={() => setSelectedProduct(product)}
        style={{ cursor: 'pointer' }}
        className="bg-white rounded-lg shadow-lg p-2 w-24 text-center hover:scale-105 transition-transform"
      >
        <p className="text-xs font-semibold text-gray-800 truncate">{product.name}</p>
        <p className="text-xs text-indigo-600 font-bold">{formatCurrency(product.price)}</p>
      </div>
    </Html>
  )
}
```

**Rules:**
- Use `distanceFactor` on Html for perspective scaling
- `center` prop centers the HTML element on the 3D point
- onClick on the div — not on a mesh
- Always have a fallback position if shelf_position is out of range

---

## PATTERN 08: Form with Validation

```javascript
// src/components/checkout/CheckoutForm.jsx

import { useState } from 'react'
import { validateCheckoutForm } from '@/utils/validators'

/**
 * Checkout form with client-side validation.
 * @param {Object} props
 * @param {Function} props.onSubmit - Called with form data when valid
 * @param {boolean} props.isLoading - Disables form during submission
 */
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
    setFormData(prev => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = () => {
    const validationErrors = validateCheckoutForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSubmit(formData)
  }

  return (
    <div className="space-y-4">
      {/* Fields rendered here with error display */}
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg disabled:opacity-50"
      >
        {isLoading ? 'Processing...' : 'Confirm Purchase'}
      </button>
    </div>
  )
}
```

**Rules:**
- No `<form>` tags — use `<div>` and `onClick` (see RULES.md critical UI requirements)
- Validation runs before calling onSubmit
- Errors are field-specific objects, not a single error string
- Clear field error when user starts typing in that field
- Button disabled during loading state
- Button text changes during loading state

---

## PATTERN 09: formatCurrency Utility

```javascript
// src/utils/formatCurrency.js

/**
 * Formats a number as Indian Rupee currency string.
 * @param {number} amount - Amount in INR
 * @returns {string} Formatted string e.g. "₹2,499.00"
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount)
}
```

Usage: `formatCurrency(2499)` → `"₹2,499.00"`

---

## PATTERN 10: How to Add a New Shop (Zero Code Pattern)

Adding a 6th shop requires ONLY:

1. Insert a row into the `shops` table in Supabase:
```sql
INSERT INTO shops (name, theme, description, color)
VALUES ('NewShop', 'Category', 'Description here', '#hexcolor');
```

2. Insert products with the new shop's UUID:
```sql
INSERT INTO products (shop_id, name, description, price, shelf_position)
VALUES ('[new-shop-uuid]', 'Product Name', 'Description', 999.00, 1);
```

3. That is all. No code changes required.

The ShopTemplate component handles all shops identically via props.
The lobby dynamically fetches and renders all active shops.
This is the Open/Closed principle in action.

---

## PATTERN 11: Constants File

```javascript
// src/utils/constants.js

/** Maximum items allowed in cart simultaneously */
export const MAX_CART_ITEMS = 20

/** 3D world position for each shelf slot (1-indexed) */
export const SHELF_POSITIONS = {
  1: [-4, 1.5, -6],
  2: [-2, 1.5, -6],
  3: [0,  1.5, -6],
  4: [2,  1.5, -6],
  5: [-4, 0.5, -6],
  6: [-2, 0.5, -6],
  7: [0,  0.5, -6],
  8: [2,  0.5, -6],
}

/** Order status display labels */
export const ORDER_STATUS_LABELS = {
  confirmed:  'Confirmed',
  processing: 'Processing',
  shipped:    'Shipped',
  delivered:  'Delivered',
  cancelled:  'Cancelled',
}

/** Order status badge colors (Tailwind classes) */
export const ORDER_STATUS_COLORS = {
  confirmed:  'bg-blue-100 text-blue-800',
  processing: 'bg-yellow-100 text-yellow-800',
  shipped:    'bg-purple-100 text-purple-800',
  delivered:  'bg-green-100 text-green-800',
  cancelled:  'bg-red-100 text-red-800',
}
```

**Rules:**
- All magic numbers and strings live here
- JSDoc comment on every constant explaining its purpose
- Group related constants together with a blank line between groups

---

*Agents: Use these patterns. Do not deviate. Consistency is the goal.*
