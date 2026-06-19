# Wishlist & Reviews

> Heart-toggle save list + product/pet reviews with rating breakdown.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## PDF reference

PDF Module 12 — *Reviews, Ratings & Wishlist (10 features)*

## Files

| File | Purpose |
|---|---|
| `client/src/store/wishlistStore.ts` | Zustand store with `ids[]`, `toggle`, `has`, `count`. Persisted to `localStorage` (key `petverse-wishlist`) |
| `client/src/components/WishlistButton.tsx` | Heart icon button — overlay-styled, stops parent Link nav |
| `client/src/pages/Wishlist.tsx` | `/wishlist` page splitting saved pets vs products |
| `client/src/components/ReviewsSection.tsx` | Rating average + 5-bar breakdown + review cards + "Write a review" inline form |
| `client/src/data/reviews.ts` | 14 mock reviews — 6 for pets, 8 for vets |

## Where wishlist heart appears

- Every `PetCard` (top-right of image)
- Every `ProductCard` (top-right of image)
- Navbar — heart icon with rose-colored unread badge

## Where reviews appear

- `PetDetails` page — bottom of page, filtered by `targetId === pet.id`
- `VetProfile` page — section in the article body, filtered by `targetId === vet.id`

## Review model

```ts
interface Review {
  id: string;
  targetId: string;  // pet or vet id
  author: string;
  rating: 1|2|3|4|5;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  helpful: number;
}
```

---

### Related docs
- [role-customer.md](./role-customer.md)
- [features-notifications.md](./features-notifications.md) — "Back in stock" alert deep-links to wishlist
