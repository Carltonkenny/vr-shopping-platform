# BUILD_ORDER.md — Sequenced Task List
# VR Shopping Platform
# Author: Carlton Kenny Nukathoti
# Version: 1.0
# Last Updated: 2026-06-08

---

## HOW TO USE THIS FILE

1. Work tasks in order. Do not skip ahead.
2. Each task is one agent session. One task. One session. Full stop.
3. Brief the agent with: this task + CLAUDE.md + relevant contract files.
4. Check every box in Definition of Done before marking a task complete.
5. Git commit after every completed task.
6. Update CLAUDE.md "Current Build Status" at end of each day.

---

## PHASE 0 — SETUP (Before Day 1 coding)
**Owner: You (human). No agent needed.**

### TASK-000: Project Initialization
```
Status: [ ] Not Started

Steps:
  1. npm create vite@latest vr-shop -- --template react
  2. cd vr-shop
  3. npm install
  4. Install dependencies:
     npm install @react-three/fiber @react-three/drei three
     npm install @tanstack/react-query zustand
     npm install react-router-dom @supabase/supabase-js
     npm install tailwindcss postcss autoprefixer
     npx tailwindcss init -p
     npx shadcn-ui@latest init
  5. Create .env file with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
  6. Add .env to .gitignore
  7. Create /docs folder and paste all 9 spec documents
  8. git init && git add . && git commit -m "[TASK-000] Project initialized"

Definition of Done:
  [ ] npm run dev starts without errors
  [ ] .env exists with real Supabase credentials
  [ ] .env is in .gitignore
  [ ] All spec documents are in /docs folder
  [ ] Initial git commit made
```

### TASK-001: Supabase Schema Setup
```
Status: [ ] Not Started
Owner: You (human — run SQL in Supabase dashboard)

Steps:
  1. Open Supabase project SQL Editor
  2. Run complete SQL setup script from DATA_MODELS.md
  3. Verify all 5 tables created: profiles, shops, products, orders, order_items
  4. Verify RLS is enabled on all 5 tables
  5. Verify profile trigger is active
  6. Verify seed data: 5 shops, 15 products visible in Table Editor

Definition of Done:
  [ ] All 5 tables exist in Supabase
  [ ] RLS enabled on all tables (green lock icon)
  [ ] Profile trigger firing (test: create a user, check profiles table)
  [ ] Seed data present: 5 shops, 15 products
```

---

## PHASE 1 — FOUNDATION (Day 1)

### TASK-002: Supabase Client + Auth Service
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, API_CONTRACTS.md (Auth Contracts section)
Output files:
  - src/services/supabaseClient.js
  - src/services/authService.js

Brief for agent:
  "Create two files exactly as specified in API_CONTRACTS.md Auth Contracts section.
   supabaseClient.js exports a single Supabase client instance.
   authService.js exports: signUp, signIn, signOut, getSession, getUserRole.
   Follow RULES.md naming conventions. No default exports — named exports only."

Definition of Done:
  [ ] supabaseClient.js exports named 'supabase'
  [ ] authService.js exports all 5 functions
  [ ] Each function matches contract in API_CONTRACTS.md exactly
  [ ] Error handling pattern from API_CONTRACTS.md applied to all functions
  [ ] No console.log statements
  [ ] Files under 80 lines each
```

### TASK-003: Auth Hook + Auth Context
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, ARCHITECTURE.md (Auth Flow section)
Input files: src/services/authService.js
Output files:
  - src/hooks/useAuth.js
  - src/context/AuthContext.jsx

Brief for agent:
  "Create AuthContext.jsx that provides user, role, isLoading, signIn, signOut, signUp
   to the entire app via React Context. Create useAuth.js as a hook that consumes
   AuthContext. On mount, call getSession(). If session exists, call getUserRole()
   to populate role. Listen to supabase.auth.onAuthStateChange() for session changes.
   Follow ARCHITECTURE.md auth flow exactly."

Definition of Done:
  [ ] AuthContext provides: user, role, isLoading, signIn, signOut, signUp
  [ ] useAuth hook returns all 6 values
  [ ] Session persists on page refresh
  [ ] Role is correctly populated from profiles table
  [ ] isLoading is true only during initial session check
```

### TASK-004: App Shell + Route Structure
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, ARCHITECTURE.md (Routing section)
Input files: src/context/AuthContext.jsx, src/hooks/useAuth.js
Output files:
  - src/App.jsx
  - src/components/auth/ProtectedRoute.jsx
  - src/components/auth/AdminRoute.jsx
  - src/pages/LoginPage.jsx (placeholder only)
  - src/pages/MallLobbyPage.jsx (placeholder only)
  - src/pages/ShopPage.jsx (placeholder only)
  - src/pages/admin/AdminDashboardPage.jsx (placeholder only)

Brief for agent:
  "Create App.jsx with all routes from ARCHITECTURE.md routing section.
   ProtectedRoute redirects to /login if no user in useAuth.
   AdminRoute redirects to /lobby if user exists but role !== 'admin'.
   All page components are placeholder divs with the page name as h1.
   Wrap entire app in AuthContext provider and QueryClientProvider."

Definition of Done:
  [ ] All routes defined in App.jsx match ARCHITECTURE.md exactly
  [ ] ProtectedRoute blocks unauthenticated access
  [ ] AdminRoute blocks non-admin users
  [ ] npm run dev shows no errors
  [ ] Navigating to /lobby without auth redirects to /login
```

### TASK-005: Login + Register Pages
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md
Input files: src/hooks/useAuth.js
Output files:
  - src/pages/LoginPage.jsx
  - src/pages/RegisterPage.jsx
  - src/components/auth/LoginForm.jsx
  - src/components/auth/RegisterForm.jsx

Brief for agent:
  "Build LoginPage with email + password form. On submit call signIn from useAuth.
   On success navigate to /lobby. On error show error message below form.
   RegisterPage with email + password + displayName. On submit call signUp.
   On success navigate to /lobby. Style with Tailwind — dark theme, centered card.
   Client-side validation: email format, password min 6 chars, all fields required."

Definition of Done:
  [ ] Login works end to end with real Supabase credentials
  [ ] Register creates user AND profile in Supabase
  [ ] Wrong credentials shows human-readable error
  [ ] Form shows loading state during API call
  [ ] On success, user lands on /lobby
  [ ] Admin user role correctly detected and admin routes accessible
```

---

## PHASE 2 — CORE EXPERIENCE (Day 2)

### TASK-006: Zustand Stores
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, ARCHITECTURE.md (State Architecture section)
Output files:
  - src/store/cartStore.js
  - src/store/shopStore.js
  - src/store/uiStore.js

Brief for agent:
  "Create three Zustand stores exactly as defined in ARCHITECTURE.md State Architecture.
   cartStore: items array, addItem (increments quantity if exists), removeItem,
   updateQuantity, clearCart, and a computed total getter.
   shopStore: currentShopId, setCurrentShop, exitShop.
   uiStore: isCartOpen, toggleCart, selectedProductId, setSelectedProduct, clearSelectedProduct.
   No direct component imports. Pure state only."

Definition of Done:
  [ ] cartStore addItem increments quantity if product already in cart
  [ ] cartStore total correctly sums all items
  [ ] clearCart empties items array
  [ ] All three stores exportable and consumable via useStore hooks
```

### TASK-007: Shop + Product Services and Hooks
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, API_CONTRACTS.md (Shop + Product contracts)
Input files: src/services/supabaseClient.js
Output files:
  - src/services/shopService.js
  - src/services/productService.js
  - src/hooks/useShops.js
  - src/hooks/useProducts.js

Brief for agent:
  "Implement all shop and product service functions from API_CONTRACTS.md.
   useShops hook uses TanStack Query with key ['shops', 'all'] to call shopService.getActiveShops().
   useProducts(shopId) hook uses key ['products', 'byShop', shopId].
   Do not call services when shopId is undefined.
   Return { data, isLoading, error } from all hooks."

Definition of Done:
  [ ] All service functions match API_CONTRACTS.md exactly
  [ ] useShops returns 5 shops from seed data
  [ ] useProducts(shopId) returns correct products for given shop
  [ ] Hooks return isLoading true during fetch
  [ ] Hooks return error when Supabase fails
```

### TASK-008: Mall Lobby Page
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md
Input files: src/hooks/useShops.js, src/store/shopStore.js, src/hooks/useAuth.js
Output files:
  - src/pages/MallLobbyPage.jsx
  - src/components/shop/ShopCard.jsx
  - src/components/ui/NavigationBar.jsx

Brief for agent:
  "MallLobbyPage fetches shops via useShops(). Renders a grid of ShopCard components.
   ShopCard shows shop name, theme, description, and uses shop.color as background accent.
   Clicking a ShopCard calls shopStore.setCurrentShop(shop.id) then navigates to /shop/:shopId.
   NavigationBar shows app name, user display name, and logout button.
   Show loading spinner while shops are fetching. Show error message if fetch fails."

Definition of Done:
  [ ] All 5 shops visible as cards in lobby
  [ ] Each card shows correct name, theme, description
  [ ] Each card uses shop's color as visual accent
  [ ] Clicking card navigates to /shop/:shopId
  [ ] Logout button works and redirects to /login
  [ ] Loading and error states handled
```

### TASK-009: 3D Shop Environment
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, ARCHITECTURE.md (3D Scene Architecture section)
Input files: src/services/supabaseClient.js
Output files:
  - src/components/shop/ShopScene.jsx
  - src/components/shop/ShopEnvironment.jsx
  - src/components/shop/ShelfUnit.jsx
  - src/utils/constants.js (SHELF_POSITIONS)

Brief for agent:
  "ShopScene is an R3F Canvas component. Receives shopColor and shopId as props.
   ShopEnvironment renders floor, back wall, left wall, right wall using boxGeometry.
   Wall and floor colors derived from shopColor prop.
   ShelfUnit renders a shelf structure using 3 boxGeometry meshes (2 uprights + 1 shelf board).
   Render 4 ShelfUnit components at positions from ARCHITECTURE.md.
   Add ambientLight, pointLight, and OrbitControls as per ARCHITECTURE.md.
   Wrap Canvas in React Suspense with loading fallback.
   Wrap Canvas in ErrorBoundary component.
   No product rendering in this task — empty shop only."

Definition of Done:
  [ ] 3D canvas renders without errors
  [ ] Floor, walls visible with shopColor applied
  [ ] 4 shelf units visible in scene
  [ ] Camera orbits with mouse drag
  [ ] Scroll zooms in/out
  [ ] Shop does not crash the app if R3F fails (ErrorBoundary)
  [ ] Scene visible in browser at /shop/:shopId
```

### TASK-010: Products in 3D Scene + Detail Modal
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, ARCHITECTURE.md (3D Scene section)
Input files:
  src/components/shop/ShopScene.jsx
  src/hooks/useProducts.js
  src/store/uiStore.js
  src/store/cartStore.js
  src/utils/constants.js
Output files:
  - src/components/product/ProductOnShelf.jsx
  - src/components/product/ProductDetailModal.jsx

Brief for agent:
  "ProductOnShelf renders a Drei Html component at the 3D position from SHELF_POSITIONS[product.shelf_position].
   Inside the Html, render a small card showing product name and price.
   Add onClick to the Html container that calls uiStore.setSelectedProduct(product.id).
   Add cursor:pointer style on hover.
   ProductDetailModal renders as a fixed overlay (not in 3D space) when uiStore.selectedProductId is not null.
   Modal shows: product name, description, price formatted as INR, image if available.
   Modal has Add to Cart button that calls cartStore.addItem(product) then calls uiStore.clearSelectedProduct().
   Modal has Close button that calls uiStore.clearSelectedProduct().
   Integrate ProductOnShelf into ShopScene — fetch products via useProducts(shopId)."

Definition of Done:
  [ ] Products visible as cards at shelf positions in 3D scene
  [ ] Clicking product opens detail modal
  [ ] Modal shows correct product data
  [ ] Add to Cart adds to cartStore
  [ ] Cart item count updates in UI
  [ ] Modal closes cleanly
  [ ] Multiple products at different shelf positions
```

### TASK-011: Cart Drawer
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md
Input files: src/store/cartStore.js, src/store/uiStore.js
Output files:
  - src/components/cart/CartDrawer.jsx
  - src/components/cart/CartItem.jsx
  - src/components/ui/CartIcon.jsx

Brief for agent:
  "CartDrawer is a slide-in panel from the right. Visible when uiStore.isCartOpen is true.
   Renders a CartItem for each item in cartStore.items.
   CartItem shows: product name, quantity, unit price, subtotal (price × quantity).
   CartItem has a remove button that calls cartStore.removeItem(productId).
   CartDrawer footer shows: total from cartStore.total, Checkout button navigating to /checkout.
   CartIcon shows a shopping bag icon with item count badge. Calls uiStore.toggleCart on click.
   CartIcon should be visible in NavigationBar and within ShopPage."

Definition of Done:
  [ ] Cart icon visible with correct count
  [ ] Clicking icon opens/closes drawer
  [ ] All cart items shown with correct prices
  [ ] Remove button removes item
  [ ] Total updates correctly
  [ ] Checkout button navigates to /checkout
```

### TASK-012: Checkout + Order Confirmation
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, API_CONTRACTS.md (Order Contracts section)
Input files:
  src/store/cartStore.js
  src/services/supabaseClient.js
  src/hooks/useAuth.js
Output files:
  - src/pages/CheckoutPage.jsx
  - src/pages/OrderConfirmationPage.jsx
  - src/components/checkout/CheckoutForm.jsx
  - src/components/checkout/CartSummary.jsx
  - src/services/orderService.js
  - src/hooks/useOrders.js

Brief for agent:
  "CheckoutPage shows CartSummary (read-only cart view) and CheckoutForm side by side.
   CheckoutForm fields: full_name, email, address, city, pincode — all required.
   Validate all fields client-side before submit.
   On submit call orderService.createOrder() from API_CONTRACTS.md OC-01.
   On success: call cartStore.clearCart() then navigate to /order/:orderId.
   OrderConfirmationPage fetches order by ID using OC-03 contract.
   Shows: order ID, list of items, total, thank you message.
   Has 'Continue Shopping' button navigating to /lobby.
   orderService.js implements all 4 order contracts from API_CONTRACTS.md."

Definition of Done:
  [ ] Checkout form validates all fields
  [ ] Order written to orders AND order_items tables in Supabase
  [ ] Cart cleared after successful order
  [ ] Confirmation page shows correct order data
  [ ] Continue Shopping returns to lobby
  [ ] Order visible in Supabase dashboard
```

### TASK-013: Shop Page Integration + Exit Shop
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md
Input files:
  src/pages/ShopPage.jsx
  src/components/shop/ShopScene.jsx
  src/store/shopStore.js
  src/hooks/useShops.js
Output files:
  - src/pages/ShopPage.jsx (update existing)
  - src/components/shop/ExitShopButton.jsx

Brief for agent:
  "ShopPage reads :shopId from URL params. Fetches shop data to get name and color.
   Renders ShopScene with shopId and shopColor props.
   Renders NavigationBar, CartIcon, and ExitShopButton as overlays on top of 3D canvas.
   ExitShopButton calls shopStore.exitShop() and navigates to /lobby.
   Button is positioned fixed top-left, always visible.
   ShopPage does NOT re-render ShopScene when cart or modal state changes — memo correctly."

Definition of Done:
  [ ] ShopPage shows correct shop name in nav
  [ ] ShopScene renders with correct shop color
  [ ] Exit Shop button visible and working
  [ ] Exiting shop returns to lobby without app restart
  [ ] Cart icon visible and functional from within shop
  [ ] Entering a second shop works correctly
```

---

## PHASE 3 — ADMIN + DEPLOY (Day 3)

### TASK-014: Admin Services + Hooks
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, API_CONTRACTS.md (all admin contracts)
Input files: src/services/supabaseClient.js
Output files:
  - src/hooks/useAdmin.js (wraps all admin TanStack Query calls)
  Updates to:
  - src/services/shopService.js (add SC-02, SC-03, SC-04)
  - src/services/productService.js (add PC-02, PC-03, PC-04, PC-05)
  - src/services/orderService.js (add OC-04)

Brief for agent:
  "Add all admin-level service functions from API_CONTRACTS.md.
   useAdmin hook returns: shops (all), products (all), orders (all),
   createShop, updateShop, createProduct, updateProduct, deleteProduct.
   All mutations use TanStack Query useMutation and invalidate relevant query keys on success."

Definition of Done:
  [ ] All admin service functions implemented per contracts
  [ ] useAdmin hook exposes all CRUD operations
  [ ] Mutations invalidate correct query keys
  [ ] Admin queries only work when role is admin (RLS enforces this)
```

### TASK-015: Admin Dashboard + Shops Management
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md
Input files: src/hooks/useAdmin.js, src/hooks/useAuth.js
Output files:
  - src/pages/admin/AdminDashboardPage.jsx
  - src/pages/admin/AdminShopsPage.jsx
  - src/components/admin/ShopsTable.jsx
  - src/components/admin/ShopFormModal.jsx
  - src/components/admin/AdminNav.jsx

Brief for agent:
  "AdminDashboardPage shows summary cards: total shops, total products, total orders, total revenue.
   Numbers fetched via useAdmin hook.
   AdminNav is a sidebar with links to: Dashboard, Shops, Products, Orders.
   AdminShopsPage renders ShopsTable with columns: name, theme, is_active, actions.
   Actions: Edit button opens ShopFormModal pre-filled, Toggle active/inactive.
   ShopFormModal is a Shadcn Dialog with form fields for name, theme, description, color.
   Add Shop button opens empty ShopFormModal.
   Use Shadcn Table, Dialog, Button, Input, Label components throughout."

Definition of Done:
  [ ] Dashboard shows correct summary numbers
  [ ] All shops listed in table
  [ ] Add shop creates new shop in Supabase
  [ ] Edit shop updates correctly
  [ ] Toggle active/inactive works
  [ ] Table refreshes after mutations
```

### TASK-016: Admin Products + Orders Management
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md
Input files: src/hooks/useAdmin.js
Output files:
  - src/pages/admin/AdminProductsPage.jsx
  - src/pages/admin/AdminOrdersPage.jsx
  - src/components/admin/ProductsTable.jsx
  - src/components/admin/ProductFormModal.jsx
  - src/components/admin/OrdersTable.jsx

Brief for agent:
  "AdminProductsPage shows all products across all shops.
   Table columns: product name, shop name, price, stock, is_active, actions.
   Actions: Edit (opens ProductFormModal), Delete (with confirmation).
   ProductFormModal has: shop selector dropdown, name, description, price, stock, shelf_position, image_url.
   AdminOrdersPage shows all orders.
   Table columns: order ID (first 8 chars), user email, total, status, date.
   Orders are read-only — no editing in this prototype."

Definition of Done:
  [ ] All products listed with correct shop names
  [ ] Add product creates product in correct shop
  [ ] Edit product updates correctly
  [ ] Delete product removes with confirmation dialog
  [ ] All orders visible in orders table
  [ ] Order items visible on row expand or detail view
```

### TASK-017: Order History Page
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, API_CONTRACTS.md (OC-02)
Input files: src/hooks/useOrders.js, src/hooks/useAuth.js
Output files:
  - src/pages/OrderHistoryPage.jsx
  - src/components/checkout/OrderHistoryItem.jsx

Brief for agent:
  "OrderHistoryPage fetches orders for current user via useOrders(userId).
   Renders list of OrderHistoryItem components.
   Each item shows: order ID (first 8 chars + '...'), date, total, status badge, item count.
   Status badge uses color: confirmed=blue, delivered=green, cancelled=red.
   Link to this page from NavigationBar as 'My Orders'.
   Show empty state message if no orders yet."

Definition of Done:
  [ ] Order history shows all past orders for logged-in user
  [ ] Status badge shows correct color
  [ ] Empty state handled gracefully
  [ ] Accessible from navigation
```

### TASK-018: Polish + Error Boundaries + Loading States
```
Status: [ ] Not Started
Agent: OpenCode CLI
Input docs: CLAUDE.md, RULES.md, ARCHITECTURE.md (Error Handling section)
Output files:
  - src/components/ui/ErrorBoundary.jsx
  - src/components/ui/LoadingSpinner.jsx
  - src/components/ui/ErrorMessage.jsx

Brief for agent:
  "Create a React ErrorBoundary class component that catches render errors.
   Shows a friendly fallback UI with 'Something went wrong' and a Reload button.
   Wrap ShopScene in this ErrorBoundary in ShopPage.
   LoadingSpinner is a centered animated spinner using Tailwind animate-spin.
   ErrorMessage shows a red alert box with an error message prop.
   Audit all pages: every useQuery result must show LoadingSpinner when isLoading,
   ErrorMessage when error is truthy."

Definition of Done:
  [ ] ErrorBoundary wraps all R3F Canvas components
  [ ] Every loading state shows spinner
  [ ] Every error state shows ErrorMessage
  [ ] App does not white-screen on any single component failure
```

### TASK-019: Vercel Deployment
```
Status: [ ] Not Started
Owner: You (human)

Steps:
  1. Push all code to GitHub repository
  2. Connect repository to Vercel
  3. Set environment variables in Vercel dashboard:
     VITE_SUPABASE_URL
     VITE_SUPABASE_ANON_KEY
  4. Deploy
  5. Test live URL with both user and admin accounts
  6. Fix any build errors

Definition of Done:
  [ ] Live URL accessible in browser
  [ ] Login works on live URL
  [ ] All 5 shops accessible
  [ ] Admin dashboard accessible
  [ ] No console errors on live URL
  [ ] URL noted for screen recording
```

### TASK-020: Screen Recording
```
Status: [ ] Not Started
Owner: You (human)

Script (follow exactly):
  00:00  Open live URL in browser
  00:15  Register new user account
  00:45  See mall lobby with 5 shops
  01:00  Enter TechVault — navigate 3D environment
  01:45  Click Wireless Earbuds — detail modal appears
  02:00  Add to cart — count increments
  02:15  Click Smart Watch — add to cart
  02:30  Open cart drawer — 2 items visible
  02:45  Proceed to checkout
  03:00  Fill form — confirm purchase
  03:20  Order confirmation screen — note order ID
  03:35  Continue shopping — back to lobby
  03:45  Enter StyleHaven — browse products
  04:00  Exit shop — back to lobby
  04:15  Log out
  04:20  Log in as admin
  04:35  Admin dashboard — summary numbers visible
  04:50  Navigate to Products — add new product
  05:15  Navigate to Orders — see the order placed earlier
  05:30  End recording

Tools: OBS Studio or Loom
Resolution: 1920×1080 minimum
Upload: Google Drive, set link to 'Anyone with link can view'
```

---

## CONDITIONAL TASK (Only if TASK-018 done before 6 PM on Day 3)

### TASK-021: Claude API Shopping Assistant
```
Status: [ ] Conditional

Brief: Add a chat bubble in the bottom-right of ShopPage.
User types a product query. Call Claude API with the shop's product list as context.
Claude returns which products match. Highlight those products in the scene.
This is a bonus feature — do not attempt if core tasks are incomplete.
```

---

## TASK STATUS TRACKER

```
TASK-000  [ ] Project Init
TASK-001  [ ] Supabase Schema
TASK-002  [ ] Supabase Client + Auth Service
TASK-003  [ ] Auth Hook + Context
TASK-004  [ ] App Shell + Routes
TASK-005  [ ] Login + Register Pages
TASK-006  [ ] Zustand Stores
TASK-007  [ ] Shop + Product Services + Hooks
TASK-008  [ ] Mall Lobby Page
TASK-009  [ ] 3D Shop Environment
TASK-010  [ ] Products in 3D + Detail Modal
TASK-011  [ ] Cart Drawer
TASK-012  [ ] Checkout + Order Confirmation
TASK-013  [ ] Shop Page Integration + Exit
TASK-014  [ ] Admin Services + Hooks
TASK-015  [ ] Admin Dashboard + Shops
TASK-016  [ ] Admin Products + Orders
TASK-017  [ ] Order History Page
TASK-018  [ ] Polish + Error Boundaries
TASK-019  [ ] Vercel Deployment
TASK-020  [ ] Screen Recording
TASK-021  [ ] Claude API Assistant (conditional)
```

---

*Do not jump ahead. Do not combine tasks. One task. One session. Ship it clean.*
