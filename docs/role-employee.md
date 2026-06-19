# Employee

> Process orders, update stock, handle customer service, work on tasks assigned by Manager.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md) · [Foundation: role-system.md](./role-system.md)

---

## PDF reference

> **Employee** — Process orders, update stock, manage pet/product entries assigned by manager, handle customer service and operational tasks.

— PDF §5 row 3

## Portal

| Route | File |
|---|---|
| `/staff` | `client/src/pages/admin/EmployeeDashboard.tsx` |

Wrapped in `<RoleGuard allow={['employee', 'store-manager', 'super-admin']}>`.

## Tabs

| Tab | Capability |
|---|---|
| Overview | Tasks-to-do / In-progress / Completed today counters; top 5 priority tasks |
| **My Tasks** | Kanban-style 3-column board (To do / In progress / Done). Click the checkbox to **cycle status** — live React state |
| Order Queue | List of orders with "Pick & pack" / "View" action per row |
| Stock Updates | Per-product numeric input pre-filled with current stock + "Save" — quick-update UI |
| Customer Chats | Inbox of customer messages with unread dots |

## Mock data

- `client/src/data/employees.ts` — exports both `team` and `tasks` (6 tasks across 4 types: order, stock, customer, pet)
- `client/src/data/orders.ts`
- `client/src/data/products.ts`

## Task model

```ts
type EmployeeTaskStatus = 'todo' | 'in-progress' | 'done';

interface EmployeeTask {
  id: string;
  title: string;
  detail?: string;
  status: EmployeeTaskStatus;
  due: string;
  priority: 'low' | 'medium' | 'high';
  type: 'order' | 'stock' | 'customer' | 'pet';
}
```

Click the leading checkbox on a task row to cycle through `todo → in-progress → done`. State is local to the page (resets on reload).

---

### Related docs
- [role-store-manager.md](./role-store-manager.md) — Where these tasks come from
- [role-system.md](./role-system.md)
