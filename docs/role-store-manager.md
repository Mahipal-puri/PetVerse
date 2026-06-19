# Store Manager

> Daily ops: pets, products, inventory, employees, orders, adoption approvals, schedules.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md) · [Foundation: role-system.md](./role-system.md)

---

## PDF reference

> **Store Manager** — Manage pets, products, inventory, employees, orders, adoption approvals, service schedules, dashboards and daily operations.

— PDF §5 row 2

## Portal

| Route | File |
|---|---|
| `/manager` | `client/src/pages/admin/ManagerDashboard.tsx` |

Wrapped in `<RoleGuard allow={['store-manager', 'super-admin']}>`.

## Tabs

| Tab | Capability |
|---|---|
| Overview | Pending adoption count, open orders count, low-stock SKU count, pets in store; adoption queue snippet; low-stock alerts |
| Pets | Table of all pets with image, breed/age, price, availability, "Edit" / "Add pet" |
| Inventory | Product table with stock column, low-stock highlighted red with warning icon, "Restock" button per row |
| Orders | Fulfillment queue with status badge per order |
| **Adoptions** | The PDF emphasises approval workflow heavily — stateful list with **Review / Approve / Reject** buttons. Status updates live with React state. |
| Services | Grooming services list + veterinarians on duty today |
| Team | Employee roster with shift, status, "Add employee" |

## Mock data

- `client/src/data/pets.ts`
- `client/src/data/products.ts`
- `client/src/data/orders.ts`
- `client/src/data/adoptionRequests.ts` — **4 mock adoption requests with full status pipeline**
- `client/src/data/employees.ts` — staff roster
- `client/src/data/services.ts` + `client/src/data/vets.ts`

## Key behaviours

- **Adoption approval is real client-side state** — clicking Approve / Reject / Review updates the row's badge and locks the action buttons. Mirrors the PDF §6 Stage 3 (Adoption Workflow).
- Stock alerts show urgency badges when `stock ≤ 25` (matches §8 alert #1).

---

### Related docs
- [role-employee.md](./role-employee.md) — Employee is the operational layer below Manager
- [role-super-admin.md](./role-super-admin.md) — Admin can see everything Manager can
- [features-orders-coupons.md](./features-orders-coupons.md) — Order detail page links from this portal
