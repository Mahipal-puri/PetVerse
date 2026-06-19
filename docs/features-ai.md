# AI Features (PetCare-AI)

> Chatbot, pet recommendation quiz, product recommendations, vaccination/care reminders.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## PDF reference

PDF §7 *PetCare-AI Intelligence Engine* lists 6 AI feature areas:

| PDF | Implementation |
|---|---|
| AI Pet Recommendation | `client/src/pages/FindPet.tsx` — 4-step quiz at `/find-pet` |
| AI Product Recommendation | "AI Recommended — Personalised for you" section on Home (top-rated products) |
| Pet Health Assistant | Dashboard → AI Health tab (`client/src/pages/Dashboard.tsx`) |
| AI Chatbot | `client/src/components/ChatbotWidget.tsx` — floating widget mounted globally |
| Vaccination Reminder Assistant | Dashboard AI Health tab + Notification seed entries |
| Personalised Shopping Suggestions | Home "AI Recommended" carousel |

## Files

| File | Purpose |
|---|---|
| `client/src/components/ChatbotWidget.tsx` | Floating bubble (bottom-right), animated open/close, regex intent matching |
| `client/src/pages/FindPet.tsx` | Multi-step quiz: species → size → lifestyle → budget → matched pets |
| `client/src/pages/Home.tsx` | Hosts the "Find your perfect pet" gradient banner + "AI Recommended" section |
| `client/src/pages/Dashboard.tsx` (AI Health tab) | Vaccination reminders + AI care tips |

## Chatbot intent matching

Canned regex matches in `ChatbotWidget.tsx` cover:
- `/food|diet|meal|feed/i` → food recommendation
- `/vaccin|booster|shot/i` → vaccination reminder
- `/adopt/i` → adoption suggestion
- `/groom|bath|spa|nail|hair/i` → grooming options
- `/vet|doctor|appoint|sick/i` → vet booking
- `/price|cost|cheap/i` → price ranges
- `/order|track|deliver/i` → order status

Fallback: generic "I'll forward to a human" message.

## Pet recommendation quiz logic

```ts
matches = pets.filter(p =>
  (species === 'Any' || p.species === species) &&
  (p.price <= budget * 5)
).slice(0, 4);
```

Lifestyle and size are collected but currently affect only the UI experience (not filtering). Real backend would use them to rank.

---

### Related docs
- [role-customer.md](./role-customer.md) — Where the AI features surface
- [features-notifications.md](./features-notifications.md) — Vaccination reminders also feed the bell
