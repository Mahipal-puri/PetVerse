## Role Permissions Matrix

> The single source of truth for who can do what across PetVerse modules. Surfaced as a public page at `/permissions` and embedded inside the Super Admin Security tab.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## Why

The PDF (§5) describes five roles in prose, but the access boundaries between them sit inside that prose. This page hoists the boundaries into a single matrix so:

- Customers can see exactly what each role does before requesting one.
- Admins use the matrix as a checklist when wiring `<RoleGuard>` and API permissions.
- Anyone proposing a new module knows up front what the 5 access cells need to be.

## Files

| File | Purpose |
|---|---|
| `client/src/data/permissions.ts` | Typed matrix — 6 modules × 5 roles. Includes `accessStyles` colour map for the 5 levels. |
| `client/src/pages/Permissions.tsx` | `/permissions` page — hero, legend, role filter chips, full matrix, per-role cards |
| `client/src/pages/admin/AdminDashboard.tsx` | Security tab embeds a compact matrix with a "View full matrix →" link to `/permissions` |
| `client/src/components/layout/Footer.tsx` | "Role Permissions" link under the Care column |

## The matrix (PDF §5)

| Module | Super Admin | Store Manager | Employee | Veterinarian | Customer |
|---|---|---|---|---|---|
| Products & Inventory | Full | Full | Update | View | Browse |
| Pet Health Records | Full | Manage | Limited | Full | Own pets |
| Orders & Payments | Full | Manage | Process | No | Own orders |
| Adoptions | Full | Approve | Assist | Review health | Request |
| Vet Appointments | Full | Manage | Assist | Full | Book |
| System Settings | Full | Limited | No | No | No |

## Access levels

| Level | Colour | Meaning |
|---|---|---|
| `full` | emerald | Create / read / update / delete across the whole module |
| `manage` | blue | Approve, process or oversee — not platform-wide config |
| `partial` | amber | Bounded write access (a single field, a single step) |
| `read` | gray | View only, often scoped to "own" records |
| `none` | rose | No access — guarded route, hidden nav |

## Filter behaviour

The `/permissions` page has a row of role filter chips above the matrix:

- **All roles** (default) — all five columns at full opacity
- **Single role** — the picked column stays at full opacity, the other four dim to `opacity-30`. The role's own portal link is highlighted, and the legend stays visible at the top.
- The currently signed-in role (from `useAuth`) gets a small "you" badge inside its chip.

## Enforcement note

This prototype enforces guards in the frontend only via `<RoleGuard allow={[...]}>`. In production the same matrix would be re-checked server-side on every API endpoint — the file `permissions.ts` is the contract both sides should derive from.

---

### Related docs

- [role-system.md](./role-system.md) — `useAuth` + `RoleSwitcher` + `RoleGuard` that this matrix drives
- [role-super-admin.md](./role-super-admin.md) — Security tab embeds the matrix
- [role-store-manager.md](./role-store-manager.md)
- [role-employee.md](./role-employee.md)
- [role-veterinarian.md](./role-veterinarian.md)
- [role-customer.md](./role-customer.md)
