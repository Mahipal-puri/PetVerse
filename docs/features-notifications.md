# Notifications & Alert Engine

> In-app bell, alert categories, dashboard inbox, preference toggles.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## PDF reference

- §8 *Automated Stock, Health & Service Alert Engine* — 12 alert types
- Module 13 — *Notifications & Reminders (10 features)*

## Files

| File | Purpose |
|---|---|
| `client/src/store/notificationStore.ts` | Zustand store seeded with 5 mock alerts; `markRead`, `markAllRead`, `unread()` |
| `client/src/components/NotificationBell.tsx` | Navbar bell with red unread badge, animated dropdown panel |
| `client/src/pages/Dashboard.tsx` (Alerts tab) | Full inbox + "Mark all read" |
| `client/src/pages/Dashboard.tsx` (Profile tab) | Notification preference toggles |

## Alert types (matches PDF §8)

| Type | Example | Implementation |
|---|---|---|
| `vaccination` | "Buddy's rabies booster due" | Bell + Dashboard AI Health tab |
| `order` | "Order ORD-2026-1042 shipped" | Bell deep-links to `/orders/:id` |
| `appointment` | "Grooming appointment tomorrow" | Bell + dashboard |
| `stock` | "Back in stock: Premium Dry Dog Food" | Wishlist re-stock alert |
| `adoption` | "Adoption request under review" | Bell + dashboard |
| `system` | Misc | Reserved for admin events |

## Notification model

```ts
interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  time: string;
  read: boolean;
  href?: string;   // deep link
}
```

## Low-stock badge (separate but related)

`ProductCard` shows `Only {n} left` flame badge when `product.stock <= 25`. Matches PDF §8 Alert #1 (Low Inventory).

---

### Related docs
- [role-customer.md](./role-customer.md)
- [role-super-admin.md](./role-super-admin.md) — Audit log is the admin counterpart
- [features-orders-coupons.md](./features-orders-coupons.md) — Order notifications link to tracking
