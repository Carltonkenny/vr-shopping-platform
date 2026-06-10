# VR Shopping Platform

A web-based 3D virtual reality shopping experience — no headset required. Users explore five uniquely themed virtual shops, interact with products in real-time 3D, add items to cart, and complete purchases through a secure checkout flow. Built as a hiring assignment for Akshara Enterprises.

---

## Live Demo

> *Add your Vercel deployment URL here after deploying*

---

## Features

### For Shoppers
- **5 Immersive 3D Shops** — TechVault (Electronics), StyleHaven (Fashion), PageTurner (Books), NestCraft (Home), ActiveEdge (Sports)
- **Interactive Product Browsing** — Each product is rendered as a unique 3D model on display shelves. Click any product to view details, description, and price
- **Cinematic 3D Environment** — Bloom post-processing, ACES filmic tone mapping, floating particles, per-shop lighting profiles, animated neon accents
- **Full Cart & Checkout** — Add items to cart, adjust quantities, fill shipping details, and confirm purchase. Orders persist across sessions
- **Order History** — View all past orders with status tracking
- **Authentication** — Register and login with email/password via Supabase Auth. JWT sessions with Row Level Security on all data

### For Admins
- **Dashboard** — Real-time stats: total shops, products, orders, and revenue
- **Shop Management** — Create, edit, activate/deactivate shops with custom themes and colors
- **Product Management** — Full CRUD for products across all shops, including pricing, stock, shelf position, and image URLs
- **Order Monitoring** — View all customer orders with item details, customer info, and order status

### Technical Highlights
- **Zero Backend** — Entire API layer is handled by Supabase's auto-generated REST API with RLS authorization
- **Primitive Geometry Only** — All 3D models built from boxes, cylinders, and spheres. No imported GLTF assets
- **Error Resilient** — React Error Boundaries wrap all 3D scenes. Loading, error, and empty states on every page
- **Responsive Architecture** — Clean separation: Components → Hooks → Services → Supabase

---

## The Five Shops

| Shop | Theme | Products | 3D Environment |
|---|---|---|---|
| **TechVault** `#1a1a2e` | Electronics & Gadgets | 6 items | LED strips, giant wall screen, tech bench, glowing pedestals |
| **StyleHaven** `#2d1b69` | Fashion & Clothing | 6 items | Mannequins, clothing rack, wall mirror, runway floor, spotlights |
| **PageTurner** `#1a2e1a` | Books & Stationery | 6 items | Full bookshelf wall, reading lamp, armchair, wall clock, rug |
| **NestCraft** `#2e1a1a` | Home & Furniture | 6 items | Wall art, potted plants, layered rug, centerpiece table, showroom pedestal |
| **ActiveEdge** `#1a2e2e` | Sports & Fitness | 6 items | Dumbbell rack, gym bench, lockers, exercise chart, pull-up bar |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| 3D Engine | React Three Fiber (R3F) + Drei |
| Post-Processing | @react-three/postprocessing (Bloom, Vignette) |
| State (Client) | Zustand v5 |
| State (Server) | TanStack Query v5 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v6 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (JWT + RLS) |
| Deployment | Vercel |
| Language | JavaScript (JSX) |

---

## Getting Started

### Prerequisites
- Node.js 18+
- A Supabase account (free tier)
- Git

### 1. Clone & Install
```bash
git clone https://github.com/Carltonkenny/vr-shopping-platform.git
cd vr-shopping-platform
npm install
```

### 2. Configure Environment
Create a `.env` file in the project root:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Set Up Supabase
Run these SQL scripts in your Supabase SQL Editor, **in this order**:

1. **`docs/DATA_MODELS.md`** — Complete SQL setup (creates tables, RLS policies, triggers, seed data)
2. **`docs/SEED_30_PRODUCTS.sql`** — Adds 15 more products (30 total) and optimizes shelf positions
3. **`docs/SUPABASE_UPDATE.sql`** — Updates shop descriptions and adds real product images

### 4. Make Yourself Admin
```sql
UPDATE profiles SET role = 'admin'
WHERE id = (SELECT id FROM auth.users WHERE email = 'your-email@gmail.com');
```

### 5. Start Developing
```bash
npm run dev
```
Opens at `http://localhost:5173`

### 6. Build for Production
```bash
npm run build
```
Output goes to `/dist` — ready for deployment.

---

## Project Structure

```
src/
├── components/
│   ├── admin/          AdminNav
│   ├── auth/           LoginForm, RegisterForm, ProtectedRoute, AdminRoute
│   ├── cart/           CartDrawer, CartItem
│   ├── checkout/       CartSummary, CheckoutForm
│   ├── product/        ProductOnShelf (30 unique 3D models), ProductDetailModal
│   ├── shop/           ShopScene, ShopEnvironment, ShopDecorations, ShelfUnit, ShopCard
│   └── ui/             NavigationBar, CartIcon, ErrorBoundary, LoadingSpinner, ErrorMessage
├── context/            AuthContext (session management, role detection)
├── hooks/              useAuth, useShops, useProducts, useOrders, useAdmin
├── pages/              All route pages (Login, Lobby, Shop, Checkout, Confirmation, History)
│   └── admin/          Dashboard, Shops, Products, Orders
├── services/           supabaseClient, authService, shopService, productService, orderService
├── store/              cartStore, shopStore, uiStore (Zustand)
└── utils/              constants, formatCurrency, validators
```

---

## Documentation

All planning and specification documents are in the `/docs` folder:

| Document | Purpose |
|---|---|
| PRD.md | Product requirements, user stories, functional requirements |
| ARCHITECTURE.md | Technical blueprint — layers, routing, component hierarchy |
| DATA_MODELS.md | Database schema — 5 tables with RLS policies and seed data |
| API_CONTRACTS.md | Every Supabase query contract — auth, shops, products, orders |
| BUILD_ORDER.md | 21-task build sequence (all completed) |
| IMPLEMENTATION.md | Code patterns — services, hooks, stores, forms, 3D |
| RULES.md | Coding standards — SOLID, naming, security, component rules |
| CLAUDE.md | Project memory and architectural decisions |
| RISK_REGISTER.md | 13 identified risks with mitigation strategies |

---

## Assignment Details

**Project:** AI-Enabled Virtual Reality Shopping Platform
**Built for:** Akshara Enterprises
**Author:** Carlton Kenny Nukathoti
**Institution:** Garden City University, Bangalore
**Program:** B.Tech Computer Science (AI & ML)
**Deadline:** June 10, 2026 — 8:30 PM IST
**GitHub:** [Carltonkenny](https://github.com/Carltonkenny)

---

## License

This project is submitted as a hiring assignment. All rights reserved.
