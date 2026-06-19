# PetVerse — Documentation Index

> Master index of every documentation file. All docs link back here (and to each other where relevant).
> Source brief: [pet.md](../pet.md) · Full spec PDF: `PetVerse_Client_Approval_Report.pdf`

---

## Roles & Access Control

The platform supports the 5 user roles defined in the PDF (§5). Each has its own portal route, dashboard layout and permission scope.

| Doc | Role | Portal route | Source PDF section |
|---|---|---|---|
| [role-super-admin.md](./role-super-admin.md) | Super Admin | `/admin` | §5 Row 1 |
| [role-store-manager.md](./role-store-manager.md) | Store Manager | `/manager` | §5 Row 2 |
| [role-employee.md](./role-employee.md) | Employee | `/staff` | §5 Row 3 |
| [role-veterinarian.md](./role-veterinarian.md) | Veterinarian | `/vet-portal` | §5 Row 4 |
| [role-customer.md](./role-customer.md) | Customer | `/dashboard` | §5 Row 5 |

→ Foundation for all five: [role-system.md](./role-system.md) (auth store, RoleSwitcher, RoleGuard).
→ Cross-role access matrix: [role-permissions.md](./role-permissions.md) (the `/permissions` page).
→ Sign-in gate: [welcome-gate.md](./welcome-gate.md) (shared demo credentials, `/welcome` lock screen).

---

## Feature Areas

| Doc | What it covers |
|---|---|
| [features-ai.md](./features-ai.md) | AI Chatbot, Pet Recommendation quiz, AI product suggestions, vaccination reminders (PDF §7) |
| [features-wishlist-reviews.md](./features-wishlist-reviews.md) | Wishlist store, heart toggles, ReviewsSection with rating breakdown (PDF Module 12) |
| [features-notifications.md](./features-notifications.md) | NotificationBell, Alert Engine, in-dashboard preferences (PDF §8 + Module 13) |
| [features-orders-coupons.md](./features-orders-coupons.md) | Order tracking timeline, coupon system, cancellation (PDF Module 7) |
| [customer-journey.md](./customer-journey.md) | 6-step customer flow visualised at `/journey` (discovery → payment) |

---

## Architecture & Conventions

| Doc | What it covers |
|---|---|
| [architecture.md](./architecture.md) | Folder layout, state management, mock-data approach, design system |
| [CHANGELOG.md](./CHANGELOG.md) | Reverse-chronological list of every change session |

---

## How to navigate the docs

- Each role doc lists its **dashboard tabs**, **mock data sources**, **files touched** and **PDF cross-references**.
- Each feature doc lists **components**, **store hooks**, **routes** and **what it maps to in the PDF**.
- Every doc has a "Related docs" footer linking to siblings.
- Treat this index as the single hub — never deep-link between docs without also linking back here.

---

[← Back to project brief (pet.md)](../pet.md)
