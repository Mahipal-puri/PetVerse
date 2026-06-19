# Super Admin

> Full platform control: users, payments, security, integrations, global settings.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md) · [Foundation: role-system.md](./role-system.md)

---

## PDF reference

> **Super Admin** — Full platform control, role permissions, users, store configuration, reports, payments, security, integrations and global settings.

— PDF §5 row 1

## Portal

| Route | File |
|---|---|
| `/admin` | `client/src/pages/admin/AdminDashboard.tsx` |

Wrapped in `<RoleGuard allow={['super-admin']}>`. Other roles see an access-restricted page.

## Tabs

| Tab | Capability |
|---|---|
| Overview | KPI stats (revenue, orders, users, adoptions), revenue bar chart, latest audit activity, system health (API, webhooks, DB) |
| Users | Sortable table of all users with avatar, role badge, joined date, last seen, active status. "Invite" CTA |
| Reports | Sales by channel chart, top product categories with %, adoption funnel |
| Payments | Recent transaction table, Razorpay/Stripe/COD filter, "Export CSV" and "Refund" actions |
| Security | Full audit log (info / warning / critical), role permissions matrix mapping the PDF §5 table |
| Integrations | Cards for Razorpay, Stripe, Cloudinary, Twilio, SendGrid, Google Analytics with connection status |
| Settings | Store configuration (currency, timezone, shipping threshold, GST) + global feature flags (toggle switches) |

## Mock data

- `client/src/data/users.ts` — 9 mock users across all roles
- `client/src/data/auditLog.ts` — 7 audit entries
- `client/src/data/orders.ts` — order list for payments
- `client/src/data/products.ts` — for low-stock counts

## Linked from

- Navbar "Super Admin portal" button when the active role is super-admin
- Role switcher (bottom-left widget)

---

### Related docs
- [role-store-manager.md](./role-store-manager.md) — Manager has narrower scope
- [role-system.md](./role-system.md) — How the guard works
- [features-notifications.md](./features-notifications.md) — Audit log seeds notification types
