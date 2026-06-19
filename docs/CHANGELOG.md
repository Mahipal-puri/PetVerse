# Changelog

> Reverse-chronological log of every build session.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## 2026-06-17 — Welcome gate (role sign-in)

Site now opens with a full-screen role-picker. Same demo credentials (`demo` / `demo123`) work for all 5 roles. See [welcome-gate.md](./welcome-gate.md).

- `authStore` gains `isLoggedIn`, `signIn(role)`, `signOut()` and `DEMO_CREDENTIALS`
- New `/welcome` page — branded 2-column layout, click-to-copy credential pills, 5 role cards with radio-style selection, password show/hide toggle, inline error
- `<AppGate>` wraps the router: any URL while signed out redirects to `/welcome`; `/welcome` while signed in bounces to `/`
- `RoleSwitcher` dropdown footer now shows "Signed in as {name}" + a Sign out button (clears state and returns to `/welcome`)

## 2026-06-17 — Customer journey flow

Built the end-to-end 6-step customer journey at `/journey`. See [customer-journey.md](./customer-journey.md).

- New `client/src/data/customerJourney.ts` — typed `JourneyStep[]` (6 steps × actor / system / touches / artifact)
- New `client/src/pages/CustomerJourney.tsx` — hero with interactive step simulator (Next / Reset), progress dots, vertical timeline with action ⇄ result columns, end-of-journey banner
- Each step links out to every live page in the app that participates (Shop, Pets, /find-pet, Cart, Login, Checkout…)
- Footer Care column links "Customer Journey"

## 2026-06-17 — Role permissions matrix

Built the cross-role access matrix as its own page. See [role-permissions.md](./role-permissions.md).

- New `/permissions` route with hero, legend, role filter chips, 6×5 matrix and per-role cards
- New `client/src/data/permissions.ts` — typed `PermissionRow[]` plus `accessStyles` colour map (`full`/`manage`/`partial`/`read`/`none`)
- Super Admin → Security tab now has a "View full matrix →" link to the public page
- Footer Care column links "Role Permissions"

## 2026-06-17 — Role system + 4 staff portals

Added all 5 user roles defined in PDF §5. See [role-system.md](./role-system.md) for the foundation, then per-role:
[role-super-admin.md](./role-super-admin.md), [role-store-manager.md](./role-store-manager.md), [role-employee.md](./role-employee.md), [role-veterinarian.md](./role-veterinarian.md), [role-customer.md](./role-customer.md).

- New `UserRole` type + `useAuth` Zustand store with persona personas for each role
- Floating `<RoleSwitcher />` widget (bottom-left) — switches viewing role on the fly
- `<RoleGuard>` component for protected pages
- Shared `<AdminShell>` layout used by all 4 staff portals (header band, sidebar nav, stat cards)
- 4 new portal routes: `/admin`, `/manager`, `/staff`, `/vet-portal`
- New mock data: `users.ts`, `employees.ts`, `auditLog.ts`, `medicalRecords.ts`, `adoptionRequests.ts`
- Navbar adapts: customer sees Shop/Pets/Adoption…, staff sees portal links
- Established docs/ folder structure with [INDEX.md](./INDEX.md) hub

## 2026-06-17 — AI, Wishlist, Reviews, Notifications, Order Tracking

Built four PDF feature groups:
[features-ai.md](./features-ai.md), [features-wishlist-reviews.md](./features-wishlist-reviews.md), [features-notifications.md](./features-notifications.md), [features-orders-coupons.md](./features-orders-coupons.md).

- Floating `<ChatbotWidget />` with regex intent matching (food, vaccin, groom, vet, order…)
- New `/find-pet` AI quiz (4 steps → matched pets)
- Wishlist heart on every PetCard/ProductCard, `/wishlist` page, navbar count
- `<ReviewsSection>` with rating breakdown, added to PetDetails + VetProfile
- `<NotificationBell>` in navbar with 5 alert types (vaccination/order/appointment/stock/adoption)
- `/orders/:id` with 5-stage tracking pipeline + cancel
- Coupon engine in `/checkout` (PETLOVE10, WELCOME50, PAWS200)
- Dashboard expanded: Alerts tab, AI Health tab, notification preferences

## 2026-06-17 — Wikipedia-style vet profiles

- New `/vet/:id` page with infobox + 9 article sections + Google-panel quick info
- Vet mock data enriched with bio, education, license, weekly schedule, awards
- VetCard buttons now navigate to profile with optional pre-selected slot

## 2026-06-17 — Animation pass (Magic UI / React Bits)

- Added Framer Motion + custom primitives (NumberTicker, ShimmerButton, BorderBeam, Marquee, AnimatedGradientText, BlurFadeIn)
- Animated Home hero, Shop product grid (stagger + AnimatePresence layout), PetDetails reveals
- `cn()` upgraded to `clsx` + `tailwind-merge`

## 2026-06-17 — Customer-facing frontend scaffold

- React 18 + TS + Vite + Tailwind, custom UI primitives
- 13 customer routes (Home, Shop, Pets, Adoption, Grooming, Vet, Cart, Checkout, Auth, Dashboard, 404)
- Mock data: pets, products, services, vets, categories with real Unsplash photos
- Cart + Zustand + persist

---

[← Back to INDEX](./INDEX.md)
