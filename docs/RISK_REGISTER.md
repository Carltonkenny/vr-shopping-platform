# RISK_REGISTER.md — Risk Register
# VR Shopping Platform
# Author: Carlton Kenny Nukathoti
# Version: 1.0
# Last Updated: 2026-06-08

---

## RISK SCORING

Likelihood: H = High (likely to happen), M = Medium (possible), L = Low (unlikely)
Impact:     H = High (blocks delivery), M = Medium (degrades quality), L = Low (minor inconvenience)
Priority:   HH = Critical, HM/MH = High, MM = Medium, rest = Low

---

## TECHNICAL RISKS

### RISK-01: R3F 3D scene crashes on demo machine
```
Likelihood: H
Impact:     H
Priority:   CRITICAL

Cause:
  WebGL may be disabled, hardware-accelerated graphics may be unavailable,
  or browser may lack WebGL 2 support.

Mitigation:
  1. Test on the exact machine you will use for recording by Day 2
  2. Wrap ShopScene in ErrorBoundary — crash shows flat fallback, not white screen
  3. Have a fallback ShopPage that renders a 2D product grid if R3F fails
  4. Test on Chrome — most reliable WebGL support

Detection:
  Open chrome://gpu in browser — check "WebGL: Hardware accelerated"
  If software-rendered only, expect performance issues
```

### RISK-02: Supabase RLS blocks legitimate queries
```
Likelihood: M
Impact:     H
Priority:   HIGH

Cause:
  RLS policy misconfiguration causes data not to load for valid users.
  Most common: forgetting auth.role() = 'authenticated' check.

Mitigation:
  1. Test every role immediately after writing each RLS policy
  2. Test with: logged-out user, logged-in user, logged-in admin
  3. Use Supabase Table Editor to manually verify policies are applied
  4. Keep Supabase SQL editor open during Day 1 for quick fixes

Detection:
  Supabase returns empty array [] instead of data with no error.
  This is the RLS silent-block pattern. If data is empty, check RLS first.

Fix:
  In Supabase dashboard → Table → RLS → check policies are correct
```

### RISK-03: TanStack Query stale data in 3D scene after admin adds product
```
Likelihood: M
Impact:     M
Priority:   MEDIUM

Cause:
  Admin adds a product. User shop still shows old product list because
  TanStack Query has cached the previous result.

Mitigation:
  Set staleTime: 0 for product queries during development.
  In production prototype, 5 minutes is acceptable.
  Admin mutations invalidate ['products', 'byShop'] query key.

Detection:
  After admin adds product, switch to user view — product does not appear.
```

### RISK-04: Drei Html overlay z-index conflicts with UI modals
```
Likelihood: M
Impact:     M
Priority:   MEDIUM

Cause:
  Product cards rendered via Drei Html exist in a separate DOM layer.
  They may render on top of or behind modals unexpectedly.

Mitigation:
  ProductDetailModal is rendered outside the R3F Canvas using React Portal.
  Set zIndex: 9999 on modal overlay.
  Set pointer-events: none on Canvas when modal is open.

Detection:
  Click product, modal appears but 3D cards still visible on top.
```

### RISK-05: OrbitControls conflicts with HTML element click events
```
Likelihood: H
Impact:     M
Priority:   HIGH

Cause:
  Dragging camera in 3D scene accidentally triggers click on product card.

Mitigation:
  Use `onClick` only — not `onPointerDown`.
  Add drag detection: track mousedown position, if mouse moved > 5px before mouseup,
  treat as drag not click.
  Drei Html elements have `pointerEvents: 'auto'` by default — keep it.

Detection:
  Drag camera — product detail modal opens unexpectedly.
```

### RISK-06: Vercel deployment fails due to environment variable names
```
Likelihood: M
Impact:     H
Priority:   HIGH

Cause:
  Vite requires environment variables to be prefixed with VITE_.
  If added to Vercel without this prefix, they are undefined in browser.

Mitigation:
  Verify variable names: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
  Double-check in Vercel → Project → Settings → Environment Variables
  After adding, trigger a redeploy

Detection:
  App loads but shows "Missing Supabase environment variables" error.
```

### RISK-07: Supabase free tier rate limits during demo
```
Likelihood: L
Impact:     H
Priority:   HIGH

Cause:
  Supabase free tier has 500MB database and 2GB bandwidth.
  Unlikely to hit during a demo but possible if many concurrent users.

Mitigation:
  Use TanStack Query caching — minimize redundant requests.
  staleTime: 1000 * 60 * 5 means products are not re-fetched for 5 minutes.
  Demo uses one browser session — minimal risk.

Detection:
  Supabase returns 429 Too Many Requests.
```

### RISK-08: Agent produces code that modifies files outside task scope
```
Likelihood: H
Impact:     M
Priority:   HIGH

Cause:
  AI coding agents sometimes modify existing files when asked to create new ones,
  introducing bugs into working code.

Mitigation:
  Git commit before EVERY agent session — non-negotiable.
  Review all changed files in git diff before accepting agent output.
  If agent modified a file not in the task's Output files list — revert that file.
  Use: git checkout -- src/path/to/unintended/file.jsx

Detection:
  Run `git diff --name-only` after agent session.
  Any file not in task's Output files list is suspect.
```

### RISK-09: Agent generates code with wrong Supabase query (hallucinated columns)
```
Likelihood: H
Impact:     H
Priority:   CRITICAL

Cause:
  Agents hallucinate column names that do not exist in the schema.
  This causes runtime errors that are hard to trace.

Mitigation:
  Always include DATA_MODELS.md in agent brief for any task touching Supabase.
  Always include API_CONTRACTS.md for the specific operation.
  After agent produces service file, manually verify column names against DATA_MODELS.md.

Detection:
  Supabase returns: "column 'xyz' does not exist" in error.message
  Or: data returns but is missing expected fields.
```

### RISK-010: 3D scene performance is too slow for screen recording
```
Likelihood: M
Impact:     H
Priority:   HIGH

Cause:
  R3F scenes can be CPU/GPU intensive. Screen recording software adds overhead.
  Combined effect: choppy, low-FPS demo that looks unprofessional.

Mitigation:
  Limit to 4 ShelfUnit components per shop (not more).
  Use meshStandardMaterial — not more expensive shader materials.
  Reduce pointLights to 2 maximum.
  Close all other applications before recording.
  Record at 1080p, not 4K.
  Test recording + app simultaneously before the final take.

Detection:
  FPS drops below 30 during camera movement.
  Use Chrome DevTools Performance tab to profile.
```

---

## SCHEDULE RISKS

### RISK-011: Day 1 auth takes longer than expected — vertical slice not complete
```
Likelihood: M
Impact:     H
Priority:   HIGH

Cause:
  Supabase auth + profile trigger + RLS + React context is 4-5 moving parts.
  Any one can cause unexpected behaviour.

Mitigation:
  Test auth in isolation using Supabase's own API tester before wiring to React.
  Create a test user in Supabase dashboard manually before testing signup flow.
  If auth not working by 9 PM Day 1: drop register page, use manually-created test users.

Decision point:
  If auth + vertical slice not done by midnight Day 1 → skip register page,
  hardcode test credentials, move to Day 2 tasks.
```

### RISK-012: 3D scene takes all of Day 2, leaving no time for admin panel
```
Likelihood: M
Impact:     M
Priority:   MEDIUM

Cause:
  3D development is less predictable than flat UI development.

Mitigation:
  TASK-009 (empty shop) and TASK-010 (products in shop) are time-boxed.
  TASK-009: max 3 hours. If not done in 3 hours, simplify to a flat room.
  TASK-010: max 2 hours.
  Admin panel is simpler than the 3D scene — it's just Shadcn tables and forms.

Decision point:
  If 3D scene not working by 6 PM Day 2 → ship a simplified flat product grid
  inside a "virtual shop" wrapper. Admin panel is more important for evaluation.
```

### RISK-013: Vercel deployment has build errors not present locally
```
Likelihood: M
Impact:     H
Priority:   HIGH

Cause:
  Path aliasing, case-sensitive imports, or missing dependencies
  may work on local but fail on Vercel's Linux build.

Mitigation:
  Run `npm run build` locally before pushing to Vercel.
  Fix all build warnings — treat them as errors.
  Verify vite.config.js path aliases are configured correctly.
  Check all imports are case-sensitive (Linux is case-sensitive, Mac is not).

Detection:
  Vercel build log shows import errors or module not found.
```

---

## RISK RESPONSE HIERARCHY

When a risk materialises, follow this order:
1. Check if mitigation steps resolve it (< 30 minutes)
2. If not resolved → implement the contingency in Decision Point
3. If no decision point → bring problem to Claude session for diagnosis
4. If still blocked after 1 hour → descope the feature, ship without it

**What to descope first if time is critically short:**
```
Priority 1 to cut: Claude API shopping assistant (TASK-021)
Priority 2 to cut: Order history page (TASK-017)
Priority 3 to cut: Admin shops management (keep products + orders only)
Never cut: Auth, 3D shop, product interaction, cart, checkout, admin orders view
```

---

*Read this register at the start of each day. Know your risks before they find you.*
