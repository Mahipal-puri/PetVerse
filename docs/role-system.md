# Role System Foundation

> Auth state, role switching and access guards that all 5 role portals rely on.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## Why

PetVerse has 5 user roles (PDF §5). Each role needs its own dashboard with different navigation, permissions and views. Since the frontend is mock-only (no real backend), we use a Zustand-persisted store + a floating role switcher to preview each role.

## Files

| File | Purpose |
|---|---|
| `client/src/types/index.ts` | `UserRole` union + `AppUser` interface |
| `client/src/store/authStore.ts` | Zustand `useAuth` hook, `ROLE_LABELS`, `ROLE_HOME` |
| `client/src/components/RoleSwitcher.tsx` | Floating bottom-left widget to switch the viewing role |
| `client/src/components/RoleGuard.tsx` | Wraps protected pages; shows a friendly redirect if the role isn't allowed |
| `client/src/components/layout/AdminShell.tsx` | Shared layout for all 4 staff portals (header band, tab sidebar, stat cards) |

## How it works

1. `useAuth` keeps `role`, `name`, `email` in `localStorage` (key `petverse-auth`).
2. `<RoleSwitcher />` is mounted globally in `App.tsx`. Clicking switches `role` instantly. If the user is currently on a portal page, they're navigated to the new role's home (`ROLE_HOME[role]`).
3. Each portal page wraps its body in `<RoleGuard allow={[...]}>`. If the current role isn't in the `allow` list, an access-restricted card is shown with a button back to the role's own portal.
4. Super Admin can preview any portal (it's allow-listed everywhere).

## Personas (mock)

| Role | Name | Email |
|---|---|---|
| Super Admin | Asha Krishnan | asha@petverse.com |
| Store Manager | Vikash Sharma | vikash@petverse.com |
| Employee | Ravi Naidu | ravi@petverse.com |
| Veterinarian | Dr. Anika Sharma | anika@petverse.com |
| Customer | Alex Iyer | alex@example.com |

## How to test

1. Open any page.
2. Click the role switcher (bottom-left, opposite the chatbot).
3. Pick a role → the navbar links update, the "Sign In / portal" button changes.
4. Visit `/admin`, `/manager`, `/staff`, `/vet-portal` directly to test the guard.

---

### Related docs
- [role-permissions.md](./role-permissions.md) — Cross-role access matrix surfaced at `/permissions`
- [role-super-admin.md](./role-super-admin.md)
- [role-store-manager.md](./role-store-manager.md)
- [role-employee.md](./role-employee.md)
- [role-veterinarian.md](./role-veterinarian.md)
- [role-customer.md](./role-customer.md)
