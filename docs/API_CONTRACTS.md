# API_CONTRACTS.md — Supabase API Contracts
# VR Shopping Platform
# Author: Carlton Kenny Nukathoti
# Version: 1.0
# Last Updated: 2026-06-08

---

## RULES FOR AGENTS

1. Every Supabase call in this project must match a contract defined here.
2. Never write a Supabase query not defined in this document without adding it here first.
3. Always check `error` before using `data`.
4. Never select `*` — always select explicit columns.
5. The Supabase client is imported ONLY from `@/services/supabaseClient.js`.

---

## SUPABASE CLIENT INITIALIZATION

**File:** `src/services/supabaseClient.js`

```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

---

## AUTH CONTRACTS

### AC-01: Sign Up

**Service:** `authService.signUp(email, password, displayName)`
**File:** `src/services/authService.js`

```javascript
const { data, error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    data: { display_name: displayName }
  }
})
```

**Response shape on success:**
```javascript
{
  user: { id: uuid, email: string },
  session: { access_token: string }
}
```

**Error cases:**
- `User already registered` → show "Email already in use"
- `Password should be at least 6 characters` → show validation message

---

### AC-02: Sign In

**Service:** `authService.signIn(email, password)`

```javascript
const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password
})
```

**Response shape on success:**
```javascript
{
  user: { id: uuid, email: string },
  session: { access_token: string }
}
```

**Error cases:**
- `Invalid login credentials` → show "Incorrect email or password"

---

### AC-03: Sign Out

**Service:** `authService.signOut()`

```javascript
const { error } = await supabase.auth.signOut()
```

---

### AC-04: Get Current Session

**Service:** `authService.getSession()`

```javascript
const { data: { session }, error } = await supabase.auth.getSession()
```

**Response:** `session` is null if not authenticated.

---

### AC-05: Get User Role

**Service:** `authService.getUserRole(userId)`

```javascript
const { data, error } = await supabase
  .from('profiles')
  .select('role')
  .eq('id', userId)
  .single()
```

**Response shape:**
```javascript
{ role: 'user' | 'admin' }
```

---

## SHOP CONTRACTS

### SC-01: Get All Active Shops (User view)

**Hook:** `useShops()`
**Service:** `shopService.getActiveShops()`
**TanStack Query Key:** `['shops', 'all']`

```javascript
const { data, error } = await supabase
  .from('shops')
  .select('id, name, theme, description, color')
  .eq('is_active', true)
  .order('created_at', { ascending: true })
```

**Response shape:**
```javascript
[
  {
    id: uuid,
    name: string,
    theme: string,
    description: string,
    color: string  // hex color
  }
]
```

---

### SC-02: Get All Shops (Admin view — includes inactive)

**Hook:** `useAdmin().shops`
**Service:** `shopService.getAllShops()`
**TanStack Query Key:** `['shops', 'admin', 'all']`

```javascript
const { data, error } = await supabase
  .from('shops')
  .select('id, name, theme, description, color, is_active, created_at')
  .order('created_at', { ascending: true })
```

---

### SC-03: Create Shop (Admin only)

**Service:** `shopService.createShop(shopData)`

```javascript
const { data, error } = await supabase
  .from('shops')
  .insert({
    name: shopData.name,
    theme: shopData.theme,
    description: shopData.description,
    color: shopData.color
  })
  .select('id, name, theme, description, color, is_active')
  .single()
```

**Input validation before calling:**
- `name`: required, min 2 chars, max 50 chars
- `theme`: required, min 2 chars
- `description`: required, min 10 chars
- `color`: required, valid hex color format

---

### SC-04: Update Shop (Admin only)

**Service:** `shopService.updateShop(shopId, updates)`

```javascript
const { data, error } = await supabase
  .from('shops')
  .update({
    name: updates.name,
    theme: updates.theme,
    description: updates.description,
    color: updates.color,
    is_active: updates.is_active
  })
  .eq('id', shopId)
  .select('id, name, theme, description, color, is_active')
  .single()
```

---

## PRODUCT CONTRACTS

### PC-01: Get Products by Shop (User view)

**Hook:** `useProducts(shopId)`
**Service:** `productService.getProductsByShop(shopId)`
**TanStack Query Key:** `['products', 'byShop', shopId]`

```javascript
const { data, error } = await supabase
  .from('products')
  .select('id, name, description, price, image_url, shelf_position')
  .eq('shop_id', shopId)
  .eq('is_active', true)
  .order('shelf_position', { ascending: true })
```

**Response shape:**
```javascript
[
  {
    id: uuid,
    name: string,
    description: string,
    price: number,       // numeric, e.g. 2499.00
    image_url: string,
    shelf_position: number  // 1-8
  }
]
```

---

### PC-02: Get All Products (Admin view)

**Hook:** `useAdmin().products`
**Service:** `productService.getAllProducts()`
**TanStack Query Key:** `['products', 'admin', 'all']`

```javascript
const { data, error } = await supabase
  .from('products')
  .select(`
    id, name, description, price, image_url,
    stock, is_active, shelf_position, created_at,
    shops ( id, name )
  `)
  .order('created_at', { ascending: false })
```

**Response shape includes joined shop:**
```javascript
[
  {
    id: uuid,
    name: string,
    price: number,
    stock: number,
    is_active: boolean,
    shops: { id: uuid, name: string }
  }
]
```

---

### PC-03: Create Product (Admin only)

**Service:** `productService.createProduct(productData)`

```javascript
const { data, error } = await supabase
  .from('products')
  .insert({
    shop_id: productData.shopId,
    name: productData.name,
    description: productData.description,
    price: productData.price,
    image_url: productData.imageUrl,
    stock: productData.stock,
    shelf_position: productData.shelfPosition
  })
  .select('id, name, price, stock, is_active')
  .single()
```

**Input validation before calling:**
- `shopId`: required, valid UUID
- `name`: required, min 2 chars, max 100 chars
- `description`: required, min 10 chars
- `price`: required, number > 0
- `stock`: required, integer >= 0
- `shelfPosition`: required, integer 1-8

---

### PC-04: Update Product (Admin only)

**Service:** `productService.updateProduct(productId, updates)`

```javascript
const { data, error } = await supabase
  .from('products')
  .update({
    name: updates.name,
    description: updates.description,
    price: updates.price,
    image_url: updates.imageUrl,
    stock: updates.stock,
    shelf_position: updates.shelfPosition,
    is_active: updates.isActive
  })
  .eq('id', productId)
  .select('id, name, price, stock, is_active')
  .single()
```

---

### PC-05: Delete Product (Admin only)

**Service:** `productService.deleteProduct(productId)`

```javascript
const { error } = await supabase
  .from('products')
  .delete()
  .eq('id', productId)
```

**After calling:** Invalidate TanStack Query key `['products', 'admin', 'all']`

---

## ORDER CONTRACTS

### OC-01: Create Order

**Service:** `orderService.createOrder(orderData, cartItems)`
**Called from:** CheckoutPage on form submit

```javascript
// Step 1: Insert order
const { data: order, error: orderError } = await supabase
  .from('orders')
  .insert({
    user_id: orderData.userId,
    full_name: orderData.fullName,
    email: orderData.email,
    address: orderData.address,
    city: orderData.city,
    pincode: orderData.pincode,
    total: orderData.total
  })
  .select('id, total, status, created_at')
  .single()

if (orderError) throw orderError

// Step 2: Insert order items
const orderItems = cartItems.map(item => ({
  order_id: order.id,
  product_id: item.product.id,
  product_name: item.product.name,       // snapshot
  quantity: item.quantity,
  price_at_purchase: item.product.price  // snapshot
}))

const { error: itemsError } = await supabase
  .from('order_items')
  .insert(orderItems)

if (itemsError) throw itemsError

return order
```

**Response shape:**
```javascript
{
  id: uuid,       // shown to user as order ID
  total: number,
  status: 'confirmed',
  created_at: timestamptz
}
```

---

### OC-02: Get Orders by User

**Hook:** `useOrders(userId)`
**Service:** `orderService.getOrdersByUser(userId)`
**TanStack Query Key:** `['orders', 'byUser', userId]`

```javascript
const { data, error } = await supabase
  .from('orders')
  .select(`
    id, total, status, created_at,
    order_items ( product_name, quantity, price_at_purchase )
  `)
  .eq('user_id', userId)
  .order('created_at', { ascending: false })
```

---

### OC-03: Get Order by ID

**Service:** `orderService.getOrderById(orderId)`
**Called from:** OrderConfirmationPage

```javascript
const { data, error } = await supabase
  .from('orders')
  .select(`
    id, full_name, email, address, city, pincode, total, status, created_at,
    order_items ( product_name, quantity, price_at_purchase )
  `)
  .eq('id', orderId)
  .single()
```

---

### OC-04: Get All Orders (Admin only)

**Service:** `orderService.getAllOrders()`
**TanStack Query Key:** `['orders', 'admin', 'all']`

```javascript
const { data, error } = await supabase
  .from('orders')
  .select(`
    id, total, status, created_at, full_name, email,
    order_items ( product_name, quantity, price_at_purchase )
  `)
  .order('created_at', { ascending: false })
```

---

## ERROR HANDLING PATTERN

Every service function must follow this pattern:

```javascript
export async function exampleServiceFunction(param) {
  const { data, error } = await supabase
    .from('table')
    .select('column')
    .eq('id', param)

  if (error) {
    console.error('[exampleServiceFunction]', error.message)
    throw new Error(error.message)
  }

  return data
}
```

The hook catches the thrown error and returns it via TanStack Query's `error` state.
The component renders an error UI when `error` is truthy.
Never return null silently when an error occurs.

---

*Agents: Every Supabase call you write must match one of these contracts exactly.*
*If you need a call not listed here, add it to this document first, then implement it.*
