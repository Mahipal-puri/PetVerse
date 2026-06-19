# Architecture

> Folder layout, state management, mock-data approach, design system.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## Stack

- React 18 + TypeScript + Vite + Tailwind CSS
- React Router v6 for routing
- Zustand (+ `persist` middleware) for global state (cart, wishlist, notifications, auth)
- Framer Motion for animations + custom Magic UI / React Bits-inspired primitives
- lucide-react for icons
- **No backend** — everything runs from typed mock data + LocalStorage

## Folder layout

```
client/src/
├── App.tsx                 BrowserRouter + ScrollToTop + RoleSwitcher + ChatbotWidget
├── main.tsx
├── index.css               Tailwind + Google Fonts + keyframes
├── types/index.ts          All shared interfaces (single file)
├── data/                   Mock data (pets, products, vets, orders, reviews, …)
├── store/                  Zustand stores: cart, wishlist, notification, auth
├── lib/utils.ts            cn() + formatINR()
├── components/
│   ├── ui/                 Small primitives — Button, Card, Input, Badge + animated set
│   ├── layout/             Navbar, Footer, AdminShell
│   └── *.tsx               Domain components — PetCard, ProductCard, ChatbotWidget, RoleSwitcher, ReviewsSection, …
└── pages/
    ├── Home.tsx, Shop.tsx, …  Customer-facing
    └── admin/
        ├── AdminDashboard.tsx
        ├── ManagerDashboard.tsx
        ├── EmployeeDashboard.tsx
        └── VetPortal.tsx
```

## State stores

| Store | Key | What it persists |
|---|---|---|
| `useCart` | `petverse-cart` | Cart items + qty |
| `useWishlist` | `petverse-wishlist` | Wishlist IDs |
| `useNotifications` | `petverse-notifications` | Read/unread state |
| `useAuth` | `petverse-auth` | Current role + persona |

All four use Zustand `persist` so they survive page reload.

## Design system

- **Brand primary** — `brand-500` (warm orange `#f97316`), defined in `tailwind.config.js`
- **Accent** — `emerald-500` for health/availability badges
- **Typography** — Inter (UI), Poppins (display headings)
- **Cards** — `rounded-2xl shadow-soft` (custom box-shadow)
- **Buttons** — `rounded-full`, 4 variants: primary / secondary / ghost / outline

## Routing map

See [INDEX.md](./INDEX.md) for the full route list grouped by role.

## Animation primitives

Six custom components inspired by Magic UI / React Bits:

| Component | What it does |
|---|---|
| `NumberTicker` | Spring-animated number rollup, fires on scroll-into-view |
| `ShimmerButton` | Conic-gradient shimmer that spins around the button |
| `BorderBeam` | Animated light traveling around card border |
| `Marquee` | Infinite horizontal scroll, pauses on hover |
| `AnimatedGradientText` | Looping gradient slide on text |
| `BlurFadeIn` | Framer Motion scroll-reveal (blur + fade + rise) |

---

### Related docs
- [role-system.md](./role-system.md) — Auth store details
- [CHANGELOG.md](./CHANGELOG.md)
