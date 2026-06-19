# Order Tracking & Coupons

> 5-stage order timeline, coupon engine, cancellation flow.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## PDF reference

- Module 7 *Orders & Fulfillment (14 features)*
- Module 6 *Cart, Checkout & Payments (16 features)* — coupons

## Files

| File | Purpose |
|---|---|
| `client/src/data/orders.ts` | 2 mock orders with full `trackingHistory` arrays |
| `client/src/data/coupons.ts` | 3 coupon codes |
| `client/src/pages/OrderDetails.tsx` | `/orders/:id` — 5-stage horizontal pipeline + vertical history + cancel button |
| `client/src/pages/Checkout.tsx` | Coupon input + quick-apply chips + discount line |

## 5-stage pipeline

```
Placed → Confirmed → Shipped → Out for Delivery → Delivered
```

Each stage has an icon (Receipt → CheckCircle → Package → Truck → Home). Current stage pulses. Progress bar fills proportionally. A separate vertical history shows actual timestamps.

`Cancelled` is a terminal alternate state — shows a red banner instead of the pipeline.

## Coupon codes (mock)

| Code | Effect | Min order |
|---|---|---|
| `PETLOVE10` | 10% off | ₹500 |
| `WELCOME50` | ₹50 flat off | none |
| `PAWS200` | ₹200 flat off | ₹2000 |

## Cancellation rule

A "Cancel order" button appears on `OrderDetails` only if `currentStageIndex < pipeline.indexOf('Shipped')`. After shipping, the button disappears.

---

### Related docs
- [role-customer.md](./role-customer.md)
- [role-store-manager.md](./role-store-manager.md) — Manager sees the same orders in fulfillment queue
- [features-notifications.md](./features-notifications.md) — "Order shipped" notification deep-links here
