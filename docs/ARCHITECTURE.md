# ARCHITECTURE.md — Technical Blueprint
# VR Shopping Platform
# Author: Carlton Kenny Nukathoti
# Version: 1.0
# Last Updated: 2026-06-08

---

## 1. SYSTEM LAYERS

```
┌─────────────────────────────────────────────────────┐
│                 PRESENTATION LAYER                  │
│   React 18 + Vite                                   │
│   React Three Fiber (3D scenes)                     │
│   Tailwind CSS + Shadcn/ui (flat UI)                │
│   React Router v6 (page routing)                    │
└───────────────────────┬─────────────────────────────┘
                        │ reads/writes
┌───────────────────────▼─────────────────────────────┐
│                   STATE LAYER                       │
│   Zustand — client state (cart, shop, UI)           │
│   TanStack Query — server state (products, orders)  │
└───────────────────────┬─────────────────────────────┘
                        │ calls
┌───────────────────────▼─────────────────────────────┐
│                  SERVICE LAYER                      │
│   /services/*.js — Supabase calls only              │
│   supabaseClient.js — single initialized instance  │
└───────────────────────┬─────────────────────────────┘
                        │ queries
┌───────────────────────▼─────────────────────────────┐
│                   DATA LAYER                        │
│   Supabase PostgreSQL                               │
│   Supabase Auth (JWT sessions)                      │
│   Supabase RLS (authorization enforcement)          │
│   Supabase Storage (product images)                 │
└─────────────────────────────────────────────────────┘
```

**Rule:** Data flows strictly top-down. Presentation never touches Data directly.
Components → Hooks → Services → Supabase. Never skip a layer.

---

## 2. ROUTING ARCHITECTURE

```
/                       → redirect to /login if unauth, /lobby if auth
/login                  → LoginPage (public)
/register               → RegisterPage (public)
/lobby                  → MallLobbyPage (protected: user, admin)
/shop/:shopId           → ShopPage (protected: user, admin)
/checkout               → CheckoutPage (protected: user)
/order/:orderId         → OrderConfirmationPage (protected: user)
/profile/orders         → OrderHistoryPage (protected: user)
/admin                  → redirect to /admin/dashboard
/admin/dashboard        → AdminDashboardPage (protected: admin only)
/admin/shops            → AdminShopsPage (protected: admin only)
/admin/products         → AdminProductsPage (protected: admin only)
/admin/orders           → AdminOrdersPage (protected: admin only)
```

### Route Protection Pattern

```jsx
// Two protection levels exist:
// Level 1: ProtectedRoute — requires authentication
// Level 2: AdminRoute — requires authentication + role === 'admin'

// Usage in App.jsx:
<Route path="/lobby" element={
  <ProtectedRoute>
    <MallLobbyPage />
  </ProtectedRoute>
} />

<Route path="/admin/dashboard" element={
  <AdminRoute>
    <AdminDashboardPage />
  </AdminRoute>
} />
```

---

## 3. COMPONENT HIERARCHY

```
App
├── AuthProvider (Supabase session context)
│   ├── Router
│   │   ├── LoginPage
│   │   │   └── LoginForm
│   │   ├── RegisterPage
│   │   │   └── RegisterForm
│   │   ├── MallLobbyPage (protected)
│   │   │   ├── NavigationBar
│   │   │   ├── ShopGrid
│   │   │   │   └── ShopCard (×5)
│   │   │   └── CartIcon
│   │   ├── ShopPage (protected)
│   │   │   ├── NavigationBar
│   │   │   ├── CartIcon
│   │   │   ├── ExitShopButton
│   │   │   └── ShopScene (R3F Canvas)
│   │   │       ├── ShopEnvironment
│   │   │       │   ├── Floor
│   │   │       │   ├── Walls
│   │   │       │   ├── Ceiling
│   │   │       │   └── ShelfUnit (×4)
│   │   │       ├── ProductOnShelf (×N) [Drei Html overlay]
│   │   │       │   └── ProductDetailModal (on click)
│   │   │       ├── AmbientLight
│   │   │       ├── PointLight
│   │   │       └── OrbitControls
│   │   ├── CheckoutPage (protected)
│   │   │   ├── CartSummary
│   │   │   └── CheckoutForm
│   │   ├── OrderConfirmationPage (protected)
│   │   │   └── OrderSummary
│   │   └── Admin Pages (admin only)
│   │       ├── AdminDashboardPage
│   │       ├── AdminShopsPage
│   │       │   ├── ShopsTable
│   │       │   └── ShopFormModal
│   │       ├── AdminProductsPage
│   │       │   ├── ProductsTable
│   │       │   └── ProductFormModal
│   │       └── AdminOrdersPage
│   │           └── OrdersTable
│   └── CartDrawer (global overlay, controlled by uiStore)
```

---

## 4. 3D SCENE ARCHITECTURE

The 3D scene is the core of the user experience.
All 3D is built with primitive geometries — no imported models.

```
ShopScene (R3F Canvas)
│
├── LIGHTING
│   ├── <ambientLight intensity={0.4} />
│   ├── <pointLight position={[0, 5, 0]} intensity={1} />
│   └── <pointLight position={[3, 3, -3]} intensity={0.6} />
│
├── ENVIRONMENT (ShopEnvironment component)
│   ├── Floor:    <mesh> <boxGeometry args={[20, 0.2, 20]} /> </mesh>
│   ├── BackWall: <mesh> <boxGeometry args={[20, 8, 0.2]} /> </mesh>
│   ├── LeftWall: <mesh> <boxGeometry args={[0.2, 8, 20]} /> </mesh>
│   └── RightWall:<mesh> <boxGeometry args={[0.2, 8, 20]} /> </mesh>
│
├── SHELVES (ShelfUnit component, rendered 4 times with different positions)
│   ├── ShelfUnit at position [-4, 0, -6]
│   ├── ShelfUnit at position [0, 0, -6]
│   ├── ShelfUnit at position [4, 0, -6]
│   └── ShelfUnit at position [-4, 0, 0]
│
├── PRODUCTS (ProductOnShelf component, one per product from database)
│   ├── Uses Drei <Html> to render React UI at 3D coordinates
│   ├── Position calculated from product.shelf_position (1-8)
│   ├── Shows ProductCard (name + price) at rest
│   └── Opens ProductDetailModal on click
│
└── CONTROLS
    └── <OrbitControls enablePan={true} enableZoom={true} maxPolarAngle={Math.PI/2} />
```

### Shelf Position to 3D Coordinate Mapping

```javascript
// In constants.js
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
```

### Shop Color to Material Mapping

Each shop's `color` field drives the environment material colors:

```javascript
// ShopEnvironment receives shopColor prop
// Floor: shopColor at 80% opacity
// Walls: shopColor at 60% opacity
// Ceiling: shopColor at 40% opacity
// Shelf: '#8B7355' (wood color, consistent across all shops)
```

---

## 5. STATE ARCHITECTURE

### Zustand Stores

**cartStore.js**
```javascript
{
  items: [],          // Array of { product, quantity }
  addItem: fn,        // Add or increment product
  removeItem: fn,     // Remove product entirely
  updateQuantity: fn, // Set specific quantity
  clearCart: fn,      // Empty cart after order
  total: computed,    // Sum of all item prices × quantities
}
```

**shopStore.js**
```javascript
{
  currentShopId: null,    // UUID of active shop
  setCurrentShop: fn,     // Enter a shop
  exitShop: fn,           // Clear currentShopId → returns to lobby
}
```

**uiStore.js**
```javascript
{
  isCartOpen: false,          // Controls CartDrawer visibility
  toggleCart: fn,
  selectedProductId: null,    // Product detail modal
  setSelectedProduct: fn,
  clearSelectedProduct: fn,
}
```

### TanStack Query Keys Convention

```javascript
['shops', 'all']                    // All active shops
['shops', 'admin', 'all']           // All shops including inactive (admin)
['products', 'byShop', shopId]      // Products for specific shop
['products', 'admin', 'all']        // All products (admin)
['orders', 'byUser', userId]        // Orders for logged-in user
['orders', 'admin', 'all']          // All orders (admin)
```

---

## 6. AUTHENTICATION FLOW

```
1. User visits app
2. App checks Supabase session (supabase.auth.getSession())
3. If no session → redirect to /login
4. User submits email + password
5. supabase.auth.signInWithPassword() called
6. On success → Supabase returns session with JWT
7. Supabase client stores session automatically
8. useAuth hook reads session → provides user object + role to app
9. Role fetched from profiles table using user.id
10. Role stored in auth context
11. Route guards read role from context
12. On logout → supabase.auth.signOut() → redirect to /login
```

---

## 7. CHECKOUT FLOW

```
1. User clicks "Checkout" in CartDrawer
2. Navigate to /checkout
3. CheckoutPage renders CartSummary + CheckoutForm
4. User fills: full_name, email, address, city, pincode
5. Client-side validation runs on submit
6. On valid → orderService.createOrder() called
7. Insert into orders table → get back order.id
8. Insert each cart item into order_items table
9. cartStore.clearCart() called
10. Navigate to /order/:orderId
11. OrderConfirmationPage fetches order by ID
12. Displays order ID, items, total
```

---

## 8. ADMIN DATA FLOW

```
Admin action: Add Product
1. Admin fills ProductFormModal
2. Calls productService.createProduct(productData)
3. Supabase insert to products table
4. RLS verifies admin role server-side
5. TanStack Query invalidates ['products', 'admin', 'all']
6. ProductsTable re-fetches and shows new product
7. In user view: ['products', 'byShop', shopId] also invalidated
8. Product appears in 3D shop immediately
```

---

## 9. ERROR HANDLING ARCHITECTURE

```
Level 1: React Error Boundary
  → Wraps ShopScene (R3F Canvas)
  → If 3D scene crashes, shows flat fallback UI
  → App continues working

Level 2: TanStack Query error states
  → Every useQuery has error returned
  → Components render error UI when error is truthy

Level 3: Service layer error handling
  → Every Supabase call checks error before using data
  → Throws typed errors that hooks catch

Level 4: Form validation
  → Client-side validation before any Supabase call
  → Prevents bad data from reaching the database
```

---

## 10. DEPLOYMENT ARCHITECTURE

```
Vercel (Frontend)
  └── React + Vite build
  └── Environment variables set in Vercel dashboard
  └── Auto-deploys from main branch

Supabase (Backend + DB)
  └── PostgreSQL database
  └── Auth service
  └── Auto-generated REST API
  └── Storage bucket for images
  └── Hosted and managed — no DevOps required
```

**Environment variables required in Vercel:**
```
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

---

*Agents: Build within this architecture. Do not invent new patterns. Do not add new layers.*
*Every component, hook, service, and store has a defined home. Use it.*
