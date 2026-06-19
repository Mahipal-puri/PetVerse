# Customer

> Browse pets/products, adopt pets, book grooming/vet, manage cart, track orders, view own pets.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md) · [Foundation: role-system.md](./role-system.md)

---

## PDF reference

> **Customer** — Browse pets/products, adopt pets, book grooming/vet appointments, manage cart/orders, view pets, track requests and update profile.

— PDF §5 row 5

## Portal

| Route | File |
|---|---|
| `/dashboard` | `client/src/pages/Dashboard.tsx` |

This is the only role **not** wrapped in `<RoleGuard>` — every other role is also a logged-in user with the customer view available. The Customer is the default role on first load.

## Tabs

| Tab | Capability |
|---|---|
| Orders | Recent orders, each row links to `/orders/:id` for full tracking timeline |
| Bookings | Grooming and vet appointments with status badges |
| My Pets | Owned pets with health status |
| Adoptions | Adoption request status |
| Alerts | All notifications with mark-read controls |
| AI Health | Vaccination reminders + AI care tips (links to [features-ai.md](./features-ai.md)) |
| Profile | Editable name/email/phone/city + **Notification preference toggles** (5 channels) |

## Public-facing pages also "for" customer

| Route | Page |
|---|---|
| `/` | Home — hero, categories, featured pets, AI quiz banner, recommendations |
| `/shop` | Product grid with filters |
| `/pets` | Pet listings |
| `/pets/:id` | Pet details + reviews |
| `/find-pet` | AI matching quiz (see [features-ai.md](./features-ai.md)) |
| `/adoption` | Adoption center |
| `/grooming` | Grooming services + booking |
| `/vet` + `/vet/:id` | Vet directory + Wikipedia-style profile |
| `/cart` `/checkout` | Cart + coupons (see [features-orders-coupons.md](./features-orders-coupons.md)) |
| `/wishlist` | Saved pets and products (see [features-wishlist-reviews.md](./features-wishlist-reviews.md)) |
| `/orders/:id` | Order detail with 5-stage tracking timeline |
| `/login` `/register` `/forgot-password` | Auth |

---

### Related docs
- [features-ai.md](./features-ai.md)
- [features-wishlist-reviews.md](./features-wishlist-reviews.md)
- [features-notifications.md](./features-notifications.md)
- [features-orders-coupons.md](./features-orders-coupons.md)
- [role-system.md](./role-system.md)
