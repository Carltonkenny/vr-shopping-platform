# RULES.md — The Law
# VR Shopping Platform
# Author: Carlton Kenny Nukathoti
# Version: 1.0
# Last Updated: 2026-06-08

---

## PREAMBLE

This file is the highest authority in this codebase.
Every AI coding agent, every human developer, every pull request must comply with these rules unconditionally.
If a rule conflicts with your instinct, follow the rule.
If a rule conflicts with another file, follow the rule.
There are no exceptions unless this file is explicitly updated.

---

## 1. THE PRIME DIRECTIVE

> "Write code that a competent developer can read, understand, extend, and debug without ever talking to you."

Every line of code you write must satisfy this statement.
If it does not, rewrite it until it does.

---

## 2. SOFTWARE ENGINEERING PRINCIPLES (MANDATORY)

### 2.1 SOLID

**S — Single Responsibility**
Every component, hook, service, and function does exactly ONE thing.
A component that renders a product card does NOT also fetch data, manage cart state, or handle routing.
Violation example: A component that calls Supabase AND renders UI AND manages local state. Split it.

**O — Open/Closed**
The system is open for extension, closed for modification.
Adding a 6th shop requires adding data only. Zero code changes to existing components.
Adding a new product type requires adding a config entry. Zero changes to ShopScene.

**L — Liskov Substitution**
Any shop component can be swapped for another shop component without breaking the system.
All shops use the same interface: `{ id, name, theme, description, position }`.

**I — Interface Segregation**
Hooks expose only what the consumer needs.
`useProducts(shopId)` returns `{ products, isLoading, error }`. Nothing else.
Do not expose internal implementation details through hook return values.

**D — Dependency Inversion**
Components depend on abstractions (hooks, services), not on concrete implementations (Supabase client).
The Supabase client is never imported directly inside a component file.
Always go through a service or hook.

### 2.2 DRY — Don't Repeat Yourself

If the same logic appears twice, it becomes a function.
If the same UI appears twice, it becomes a component.
If the same query appears twice, it becomes a hook.
There is no third occurrence of anything in this codebase.

### 2.3 YAGNI — You Aren't Gonna Need It

Do not build features not specified in PRD.md.
Do not add abstractions "for future flexibility."
Do not add configuration options that are not currently used.
Every line of code has a direct traceability to a functional requirement in PRD.md.

### 2.4 KISS — Keep It Simple, Stupid

The simplest solution that satisfies the requirement is always correct.
Complex solutions require written justification in a code comment referencing the requirement.
If you cannot explain why the complexity is necessary in one sentence, simplify.

### 2.5 Separation of Concerns

```
UI Logic       → /components (render only, no business logic)
Business Logic → /hooks (no UI, no direct Supabase calls)
Data Access    → /services (Supabase calls only, no UI, no state)
Global State   → /store (Zustand stores only)
Pure Functions → /utils (no side effects, no imports from project)
Type Contracts → /types (interfaces and types only)
Constants      → /constants (magic numbers and strings only)
```

Nothing crosses these boundaries without a documented reason.

---

## 3. CODE QUALITY RULES

### 3.1 No AI Slop

AI slop is defined as:
- Generic variable names: `data`, `result`, `response`, `item`, `thing`
- Unexplained magic numbers: `setTimeout(fn, 3000)` with no comment
- Copy-pasted code blocks that differ by one variable
- Comments that restate what the code does instead of WHY it does it
- Unused imports, variables, or functions
- TODO comments left in committed code
- Console.log statements in committed code

Every variable name must communicate its purpose.
Every function name must communicate its action and subject.

**Correct:** `const activeProductsInElectronicsShop`
**Wrong:** `const data`

**Correct:** `function fetchProductsByShopId(shopId: string)`
**Wrong:** `function getData(id)`

### 3.2 Naming Conventions

```
Components:     PascalCase          → ProductDetailModal.jsx
Hooks:          camelCase + use     → useProductsByShop.js
Services:       camelCase + Service → productService.js
Stores:         camelCase + Store   → cartStore.js
Utils:          camelCase           → formatCurrency.js
Constants:      SCREAMING_SNAKE     → MAX_CART_ITEMS
Types:          PascalCase + Type   → ProductType, ShopType
CSS classes:    kebab-case          → product-card__title
Files:          Match export name   → ProductDetailModal.jsx exports ProductDetailModal
```

No exceptions. No creative alternatives.

### 3.3 Function Rules

- Maximum function length: 30 lines
- Maximum parameters: 3 (use an options object beyond 3)
- Every function has a JSDoc comment if it is exported
- Pure functions are preferred over functions with side effects
- Side effects are isolated to hooks and services only

### 3.4 Component Rules

- Maximum component length: 80 lines (excluding JSDoc)
- One component per file
- Components accept props only — no direct store reads in presentational components
- Container components (connected to hooks/store) are named with `Container` suffix
- Every component has PropTypes or TypeScript interface defined

### 3.5 Error Handling

- Every async operation has a try/catch or error state
- Every Supabase call handles the `error` return value explicitly
- Every 3D scene is wrapped in a React Error Boundary
- Errors are never silently swallowed
- User-facing error messages are human readable, not raw error objects

---

## 4. 3D SCENE RULES

- Use React Three Fiber (R3F) for all 3D rendering
- Use Drei helpers — do not reimplement what Drei provides
- No GLTF/GLB model imports — use primitive geometries only (Box, Plane, Sphere, Cylinder)
- All 3D objects that are interactive must have a visible cursor change on hover
- Product display uses Drei `<Html>` component — not 3D text
- All 3D scenes are wrapped in `<Suspense>` with a fallback
- Camera controls use Drei `<OrbitControls>` or `<PointerLockControls>` only
- Performance: Use `<meshStandardMaterial>` not `<meshPhongMaterial>` — better performance
- Every shop uses the same ShopTemplate component with different props
- Shop switching does NOT unmount/remount the Canvas — use visibility toggling

---

## 5. STATE MANAGEMENT RULES

- Zustand for client state (cart, current shop, UI state)
- TanStack Query for server state (products, orders, shops from Supabase)
- Never mix the two: cart items are Zustand, product details are TanStack Query
- Zustand stores are never imported directly in components — always through a custom hook wrapper
- TanStack Query keys follow this convention: `['resource', 'qualifier', value]`
  - Example: `['products', 'byShop', shopId]`
  - Example: `['orders', 'byUser', userId]`

---

## 6. SUPABASE RULES

- Supabase client is initialized once in `/services/supabaseClient.js`
- Never import `createClient` outside of that file
- All Supabase calls live in `/services/` files only
- Every query checks for the `error` object before using `data`
- Row Level Security is enabled on all tables — never disable it
- Never expose the service role key in frontend code
- Use the anon key only — RLS handles authorization

---

## 7. SECURITY RULES

- No secrets in source code — all in `.env` file
- `.env` is in `.gitignore` — verify before first commit
- JWT tokens are never stored in localStorage — use Supabase session management
- Admin routes are protected at the route level AND at the Supabase RLS level
- Input validation on all form fields before Supabase calls
- User-supplied strings are never interpolated into raw queries

---

## 8. FILE AND FOLDER RULES

- No file exceeds 150 lines. If it does, split it.
- Every folder has an `index.js` barrel export
- No circular imports
- Import order: React → Third party → Internal (absolute) → Internal (relative)
- Absolute imports are configured in `vite.config.js`

---

## 9. GIT RULES

- Commit before every agent session
- Commit after every completed task in BUILD_ORDER.md
- Commit message format: `[TASK-ID] Short description of what was done`
  - Example: `[TASK-007] Add ProductDetailModal with cart integration`
- Never commit broken code to main
- Use feature branches if time permits: `feature/task-007-product-modal`

---

## 10. AGENT INTERACTION RULES

These rules govern how AI coding agents interact with this codebase:

1. **Read CLAUDE.md first.** Every session. No exceptions.
2. **Read the specific task from BUILD_ORDER.md** before writing any code.
3. **Read the relevant API_CONTRACTS.md section** before writing any Supabase call.
4. **Read DATA_MODELS.md** before referencing any database table or column.
5. **Do not create new files** not specified in ARCHITECTURE.md without flagging it.
6. **Do not modify files** outside the task scope.
7. **Do not add dependencies** not in the approved stack in CLAUDE.md.
8. **If a requirement is ambiguous**, output a question. Do not assume and proceed.
9. **Output only the files specified** in the task. Not helper files, not test files, not examples.
10. **Every output is a complete file**, not a diff or a snippet.

---

## 11. DEFINITION OF DONE

A task is DONE when:
- [ ] The feature works as specified in the PRD functional requirement
- [ ] No console errors in browser
- [ ] No unused imports
- [ ] Error states are handled and visible to the user
- [ ] Loading states are handled and visible to the user
- [ ] Code follows all naming conventions in Section 3.2
- [ ] No hardcoded strings that should be constants
- [ ] The file is under 150 lines
- [ ] Git commit made with correct message format

A task is NOT done until all checkboxes are checked.

---

## VIOLATIONS

If you find a violation of these rules in existing code:
1. Fix it in the same session if it is in a file you are already modifying
2. Log it as a comment: `// RULE-VIOLATION: [rule number] - [description]` if you cannot fix it now
3. Never introduce a new violation to match an existing one

---

*This document is the law. Ship accordingly.*
