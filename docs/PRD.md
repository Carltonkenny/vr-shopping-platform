# PRD.md — Product Requirements Document
# VR Shopping Platform
# Author: Carlton Kenny Nukathoti
# Version: 1.0
# Last Updated: 2026-06-08

---

## 1. PROBLEM STATEMENT

Traditional e-commerce platforms present products on flat, scroll-based interfaces
that provide no spatial context, no sense of scale, and no immersive browsing experience.
This platform replaces the flat catalogue with a navigable 3D virtual mall where users
walk through shops, discover products spatially, and purchase directly from within
the virtual environment — all in a standard web browser with no headset required.

---

## 2. USER PERSONAS

### Persona A — The Shopper (Role: user)
- Wants to browse products across multiple shop categories
- Expects to see product details without leaving the 3D environment
- Wants to add items to cart and complete purchase in one session
- Expects their purchase history to persist across sessions

### Persona B — The Admin (Role: admin)
- Manages the product catalogue across all 5 shops
- Needs to add, edit, and remove shops and products
- Monitors all user transactions from a central dashboard
- Does not use the 3D shopping environment for management tasks

---

## 3. USER STORIES

### Shopper Stories
```
US-01  As a shopper, I want to create an account so that I can access the platform.
US-02  As a shopper, I want to log in with email and password so that I can reach my session.
US-03  As a shopper, I want to see all 5 shops in a lobby so that I can choose where to go.
US-04  As a shopper, I want to enter any shop so that I can browse its products.
US-05  As a shopper, I want to navigate within a shop so that I can explore all products.
US-06  As a shopper, I want to click on a product so that I can see its name, description, and price.
US-07  As a shopper, I want to add a product to my cart so that I can buy it later.
US-08  As a shopper, I want to view my cart so that I can review my selections before buying.
US-09  As a shopper, I want to proceed to checkout so that I can complete my purchase.
US-10  As a shopper, I want to receive an order confirmation so that I know my purchase succeeded.
US-11  As a shopper, I want to exit a shop and enter another so that I can browse multiple stores.
US-12  As a shopper, I want to view my order history so that I can track past purchases.
US-13  As a shopper, I want my cart to persist during my session so that I don't lose selections.
```

### Admin Stories
```
US-14  As an admin, I want to log in to a dedicated dashboard so that I can manage the platform.
US-15  As an admin, I want to add a new shop so that new store environments become available.
US-16  As an admin, I want to edit shop details so that information stays accurate.
US-17  As an admin, I want to deactivate a shop so that it is hidden without deletion.
US-18  As an admin, I want to add a product to a shop so that shoppers can find and buy it.
US-19  As an admin, I want to edit a product's name, description, and price so that listings stay current.
US-20  As an admin, I want to remove a product so that discontinued items disappear immediately.
US-21  As an admin, I want to view all user orders so that I can monitor transaction activity.
```

---

## 4. FUNCTIONAL REQUIREMENTS

Each requirement is numbered, testable, and traceable to a user story.

### Authentication & Authorization
```
FR-01  [US-01] System shall allow new users to register with email, password, and display name.
FR-02  [US-02] System shall authenticate users with email and password via Supabase Auth.
FR-03  [US-02] System shall issue a JWT session on successful login.
FR-04  [US-02] System shall redirect unauthenticated users to the login page.
FR-05  [US-14] System shall assign role 'user' by default on registration.
FR-06  [US-14] System shall support role 'admin' assigned manually via Supabase dashboard.
FR-07  [US-14] System shall restrict admin routes to users with role 'admin'.
FR-08  [US-14] System shall enforce role restrictions at Supabase RLS level, not only UI level.
```

### Mall Lobby
```
FR-09  [US-03] System shall display all active shops in a lobby view after login.
FR-10  [US-03] System shall show shop name and theme color for each shop card.
FR-11  [US-03] System shall allow the user to click any shop card to enter that shop.
```

### 3D Shop Environment
```
FR-12  [US-04] System shall render a 3D navigable environment for each shop.
FR-13  [US-04] System shall use the same ShopTemplate component for all 5 shops.
FR-14  [US-05] System shall allow camera movement via mouse drag and scroll zoom.
FR-15  [US-05] System shall display products on shelf structures within the 3D environment.
FR-16  [US-06] System shall display a product detail panel when a product is clicked.
FR-17  [US-06] The product detail panel shall show: name, description, price, and image.
FR-18  [US-07] The product detail panel shall contain an "Add to Cart" button.
FR-19  [US-11] System shall provide a visible "Exit Shop" button within the 3D environment.
FR-20  [US-11] Clicking "Exit Shop" returns the user to the mall lobby without app restart.
```

### Cart
```
FR-21  [US-07] System shall add selected products to a persistent cart (Zustand).
FR-22  [US-08] System shall display a cart icon with item count visible from within the shop.
FR-23  [US-08] System shall show a cart drawer with product name, quantity, and subtotal per item.
FR-24  [US-08] System shall allow the user to remove items from the cart.
FR-25  [US-08] System shall display the total price in the cart.
FR-26  [US-13] Cart state shall persist for the duration of the browser session.
```

### Checkout
```
FR-27  [US-09] System shall present a checkout form with: full name, email, address, city, pincode.
FR-28  [US-09] System shall validate all form fields before submission.
FR-29  [US-09] System shall simulate payment (no real gateway) with a "Confirm Purchase" button.
FR-30  [US-10] System shall write a completed order to the orders and order_items tables on confirmation.
FR-31  [US-10] System shall display an order confirmation screen with order ID and items purchased.
FR-32  [US-10] System shall clear the cart after successful order confirmation.
FR-33  [US-10] System shall allow the user to return to the mall lobby from the confirmation screen.
```

### Order History
```
FR-34  [US-12] System shall display a list of the current user's past orders.
FR-35  [US-12] Each order entry shall show: order ID, date, total, and status.
FR-36  [US-12] Order history is accessible from the user's profile or navigation menu.
```

### Admin Dashboard
```
FR-37  [US-14] Admin dashboard is accessible only to users with role 'admin'.
FR-38  [US-15] Admin shall be able to create a new shop with: name, theme, description.
FR-39  [US-16] Admin shall be able to edit any shop's name, theme, and description.
FR-40  [US-17] Admin shall be able to toggle a shop's is_active status.
FR-41  [US-18] Admin shall be able to add a product to a shop with: name, description, price, image_url, stock.
FR-42  [US-19] Admin shall be able to edit any product's name, description, price, image_url, and stock.
FR-43  [US-20] Admin shall be able to delete a product permanently.
FR-44  [US-21] Admin shall be able to view all orders from all users with: user email, order total, date, status.
```

---

## 5. NON-FUNCTIONAL REQUIREMENTS

```
NFR-01  Performance:   Shop 3D scene fully rendered within 3 seconds on standard laptop.
NFR-02  Performance:   Cart operations (add, remove) respond within 100ms.
NFR-03  Reliability:   3D scene crash does not crash the entire application (Error Boundary).
NFR-04  Security:      JWT stored in Supabase-managed session only (no localStorage).
NFR-05  Security:      All Supabase tables have RLS enabled.
NFR-06  Security:      Admin routes protected at both router and RLS level.
NFR-07  Scalability:   Adding a 6th shop requires zero changes to existing components.
NFR-08  Scalability:   Adding a product requires only a database insert, no code change.
NFR-09  Usability:     User completes first purchase within 3 minutes of login.
NFR-10  Usability:     All interactive 3D objects show pointer cursor on hover.
NFR-11  Maintainability: No file exceeds 150 lines (per RULES.md).
NFR-12  Deployability: Application runs identically on Vercel as on localhost.
```

---

## 6. OUT OF SCOPE

The following are explicitly NOT part of this project:

```
- Real payment gateway (Razorpay, Stripe, PayPal)
- Headset-based VR (Oculus, Meta Quest, HTC Vive)
- Mobile responsive design (desktop browser only)
- Multi-language / internationalisation
- Product search or filtering
- Product reviews or ratings
- Inventory management with low-stock alerts
- Email notifications on order
- Social login (Google, GitHub OAuth)
- Real-time chat or support
- PWA / offline mode
```

If a stakeholder requests any of the above, refer to this document.
Do not implement out-of-scope features under deadline pressure.

---

## 7. ACCEPTANCE CRITERIA (DEMO CHECKLIST)

These are the exact scenarios that will be demonstrated in the screen recording:

```
AC-01  User registers a new account and is redirected to the mall lobby.
AC-02  User sees 5 shop cards in the lobby.
AC-03  User enters TechVault and can navigate the 3D environment.
AC-04  User clicks a product and sees a detail panel with name, description, price.
AC-05  User adds product to cart and the cart count increments.
AC-06  User opens cart drawer and sees correct items and total.
AC-07  User proceeds to checkout, fills the form, and confirms purchase.
AC-08  User sees order confirmation screen with order ID.
AC-09  User returns to lobby and enters a second shop.
AC-10  Admin logs in and lands on the admin dashboard.
AC-11  Admin adds a new product to a shop.
AC-12  Admin views the orders list and sees the order placed in AC-07.
```

All 12 acceptance criteria must pass before submission.

---

*Every line of code written in this project exists to satisfy a requirement in this document.*
*If you are building something not referenced here, stop and re-read this document.*
