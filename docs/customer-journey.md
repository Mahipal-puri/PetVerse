# Customer Journey Flow

> The end-to-end 6-step customer flow — from first browse to confirmed transaction — visualised at `/journey`.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## Why

Customers move through the same six steps regardless of whether they end up buying a product, adopting a pet or booking a vet slot. Surfacing this as its own page is a sales / onboarding asset and a contract for engineering — every step has a defined trigger, system response and artifact.

This is the customer-side companion to [role-permissions.md](./role-permissions.md), which describes the staff side.

## Files

| File | Purpose |
|---|---|
| `client/src/data/customerJourney.ts` | Typed `JourneyStep[]` — 6 steps × `{ actor, system, touches[], artifact }` |
| `client/src/pages/CustomerJourney.tsx` | `/journey` page — hero with mini step simulator, vertical timeline, completion banner |
| `client/src/components/layout/Footer.tsx` | "Customer Journey" link in the Care column |

## The 6 steps

| # | Trigger (customer) | Result (system) | Artifact |
|---|---|---|---|
| 1 | Opens Home / Shop / Pets / Adoption / Service page | Search & discovery session created | analytics event |
| 2 | Searches or filters by pet type, category, service or date | Relevant catalog & service results displayed | URL query params + filtered list |
| 3 | AI suggests pets / products / services from preference & behaviour | Recommendation cards generated | Ranked recommendation list |
| 4 | Adds to cart, saves to wishlist, selects a pet, requests adoption or books a slot | Cart / booking / request draft created | `useCart` · `useWishlist` · adoptionRequests draft |
| 5 | Logs in or registers | Customer profile linked to the in-progress transaction | `useAuth` persona + transaction binding |
| 6 | Pays via Stripe / Razorpay (or stays pending per rule) | Order / appointment / adoption status updated | `orders` + `appointments` + `adoptionRequests` |

## Interactive simulator

The hero band has a "Next step" button. Clicking it:

- Increments the active step counter (wraps from 6 → 1)
- Recolours the progress dots row underneath
- Marks completed step nodes with a check icon
- Adds a brand-coloured ring + scale to the active step's node
- Dims future steps to ~70% opacity

This is purely client-side state (`useState`) — no router, no store.

## Each step card has two columns

- **Left — Customer action**: plain prose + a row of chip-style links to every page in the app that participates ("Live in the app"). All links use React Router's `Link` so they preserve SPA navigation.
- **Right — System response**: prose + a code-styled "Artifact created" tag (the store, data file, or record that gets written).

## End-of-journey CTA

After the last step a green completion banner appears with an "Open my dashboard" button, since at that point the customer would have an order / appointment / adoption record waiting in `/dashboard`.

Below it, a small companion link points at `/permissions` so anyone curious about the staff side of these flows can pivot.

---

### Related docs

- [role-permissions.md](./role-permissions.md) — staff-side companion (who handles what)
- [role-customer.md](./role-customer.md) — customer dashboard, where confirmed records appear
- [features-ai.md](./features-ai.md) — powers step 3
- [features-orders-coupons.md](./features-orders-coupons.md) — powers step 6
