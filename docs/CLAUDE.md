# CLAUDE.md — Project Memory
# VR Shopping Platform
# Author: Carlton Kenny Nukathoti
# Version: 1.0
# Last Updated: 2026-06-08
# READ THIS FILE FIRST. EVERY SESSION. NO EXCEPTIONS.

---

## WHAT THIS PROJECT IS

A web-based Virtual Reality shopping platform where authenticated users navigate
5 distinct 3D virtual shops, interact with products displayed on shelves, and
complete purchases through a simulated checkout flow. Admins manage shops,
products, pricing, and monitor transactions via a centralized dashboard.

Submitted as a hiring assignment for Akshara Enterprises.
Deadline: June 10, 2026 — 8:30 PM IST.

---

## OWNER

Carlton Kenny Nukathoti
Final Year B.Tech — Computer Science (AI & ML)
Garden City University, Bangalore
GitHub: Carltonkenny

---

## AUTHORITY HIERARCHY

When rules conflict, follow this order:
1. RULES.md (highest authority)
2. PRD.md (what to build)
3. ARCHITECTURE.md (how to build it)
4. API_CONTRACTS.md (how to call data)
5. DATA_MODELS.md (what the data looks like)
6. This file (CLAUDE.md) — project context
7. BUILD_ORDER.md — task sequence

---

## APPROVED TECH STACK

### Frontend
```
Framework:        React 18 + Vite 5
3D Engine:        React Three Fiber (@react-three/fiber ^8)
3D Helpers:       Drei (@react-three/drei ^9)
Styling:          Tailwind CSS v3
UI Components:    Shadcn/ui
State (client):   Zustand ^4
State (server):   TanStack Query v5
Routing:          React Router v6
Auth Client:      @supabase/supabase-js v2
```

### Backend
```
Database:         Supabase (PostgreSQL)
Auth:             Supabase Auth (JWT)
Authorization:    Supabase Row Level Security (RLS)
Storage:          Supabase Storage
API:              Supabase auto-generated REST (no separate backend)
```

### Deployment
```
Frontend:         Vercel
Database/Auth:    Supabase (hosted, managed)
```

### NOT IN THIS PROJECT
```
- FastAPI or any backend framework
- Redux or MobX
- Next.js
- GLTF/GLB 3D model files
- Real payment processing
- Docker
- Any package not listed above without explicit addition to this file
```

---

## FOLDER STRUCTURE

```
src/
├── components/
│   ├── auth/              # Login, Signup, ProtectedRoute components
│   ├── shop/              # ShopTemplate, ShopLobby, ShopScene components
│   ├── product/           # ProductCard, ProductDetailModal, ProductShelf
│   ├── cart/              # CartDrawer, CartItem, CartSummary
│   ├── checkout/          # CheckoutForm, OrderConfirmation
│   ├── admin/             # AdminDashboard, ShopManager, ProductManager, OrdersTable
│   └── ui/                # Shared UI: Button, Modal, LoadingSpinner, ErrorBoundary
├── hooks/
│   ├── useAuth.js         # Auth state, login, logout, signup
│   ├── useShops.js        # Fetch all active shops
│   ├── useProducts.js     # Fetch products by shopId
│   ├── useOrders.js       # Fetch orders by userId
│   ├── useCart.js         # Cart operations (wrapper over cartStore)
│   └── useAdmin.js        # Admin CRUD operations
├── services/
│   ├── supabaseClient.js  # Single Supabase client instance
│   ├── authService.js     # Auth operations
│   ├── shopService.js     # Shop CRUD
│   ├── productService.js  # Product CRUD
│   └── orderService.js    # Order operations
├── store/
│   ├── cartStore.js       # Zustand: cart items, total
│   ├── shopStore.js       # Zustand: current shop, navigation state
│   └── uiStore.js         # Zustand: modal states, loading flags
├── types/
│   ├── shop.types.js      # ShopType interface
│   ├── product.types.js   # ProductType interface
│   └── order.types.js     # OrderType, OrderItemType interfaces
├── utils/
│   ├── formatCurrency.js  # Format numbers to INR
│   ├── validators.js      # Form validation functions
│   └── constants.js       # App-wide constants
├── pages/
│   ├── LoginPage.jsx
│   ├── MallLobbyPage.jsx
│   ├── ShopPage.jsx
│   ├── CheckoutPage.jsx
│   ├── OrderConfirmationPage.jsx
│   └── admin/
│       ├── AdminDashboardPage.jsx
│       ├── AdminShopsPage.jsx
│       ├── AdminProductsPage.jsx
│       └── AdminOrdersPage.jsx
├── App.jsx                # Routes only — no business logic
├── main.jsx               # Entry point
└── index.css              # Tailwind base imports only
```

---

## THE 5 SHOPS

```
ID  Name                    Theme Color    Products
1   TechVault               #1a1a2e        Electronics & Gadgets
2   StyleHaven              #2d1b69        Fashion & Clothing
3   PageTurner              #1a2e1a        Books & Stationery
4   NestCraft               #2e1a1a        Home & Furniture
5   ActiveEdge              #1a2e2e        Sports & Fitness
```

Each shop renders using the same `ShopTemplate` component.
Shop identity is determined by props, not by separate component files.

---

## THE TWO USER ROLES

```
user   → Can: browse shops, view products, add to cart, checkout, view own orders
admin  → Can: everything user can + manage shops, manage products, view all orders
```

Role is stored in `profiles.role` in Supabase.
Role is checked at route level (React Router) AND at data level (Supabase RLS).
Both checks must pass. Either alone is insufficient.

---

## ENVIRONMENT VARIABLES

```
VITE_SUPABASE_URL=           # From Supabase project settings
VITE_SUPABASE_ANON_KEY=      # From Supabase project settings — anon key only
```

These live in `.env` at project root.
`.env` is in `.gitignore`.
Never hardcode these values.

---

## KEY ARCHITECTURAL DECISIONS AND WHY

| Decision | Reason |
|---|---|
| No FastAPI backend | Not in contract. Supabase REST + RLS replaces it entirely. |
| Primitive geometries only in 3D | GLTF loading is high-risk in 3-day timeline. Geometries are reliable. |
| Supabase direct from frontend | Supabase RLS provides server-side authorization. Safe pattern. |
| Zustand over Redux | Redux overhead is unjustified at this scope. Zustand is 20 lines. |
| Shadcn/ui for admin | Pre-built accessible components. Admin dashboard in hours, not days. |
| One ShopTemplate for all shops | Open/Closed principle. Add shop = add data. Zero code changes. |

---

## CURRENT BUILD STATUS

```
[ ] Day 1 — Foundation
    [ ] Supabase schema created and seeded
    [ ] Auth working end to end
    [ ] One shop, one product, full vertical slice

[ ] Day 2 — Core Features
    [ ] All 5 shops navigable
    [ ] Product interaction and cart
    [ ] Checkout and order persistence

[ ] Day 3 — Admin + Deploy
    [ ] Admin dashboard complete
    [ ] Deployed to Vercel
    [ ] Screen recording complete
```

Update this section at the end of every working day.

---

## WHAT DONE LOOKS LIKE FOR THIS PROJECT

A user can:
1. Open the app URL in a browser
2. Log in with email and password
3. See a lobby with 5 shops
4. Enter any shop and navigate the 3D environment
5. Click a product and see its name, description, and price
6. Add the product to cart
7. Complete a checkout with a confirmation
8. Exit the shop and enter another shop

An admin can:
1. Log in with admin credentials
2. Access the admin dashboard
3. Add, edit, delete shops and products
4. View all user orders

*This is the complete acceptance criteria. Nothing more is required.*

---

*Read this file. Then read RULES.md. Then read the task in BUILD_ORDER.md. Then code.*
