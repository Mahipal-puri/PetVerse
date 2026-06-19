# Veterinarian

> Doctor profile, schedule, medical records, vaccination records, prescriptions, consultation notes.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md) · [Foundation: role-system.md](./role-system.md)

---

## PDF reference

> **Veterinarian** — Manage doctor profile, appointment schedule, medical records, vaccination records, prescriptions and veterinary consultation notes.

— PDF §5 row 4

## Portal

| Route | File |
|---|---|
| `/vet-portal` | `client/src/pages/admin/VetPortal.tsx` |

Wrapped in `<RoleGuard allow={['veterinarian', 'super-admin']}>`. The demo persona is **Dr. Anika Sharma** (vet `v1`).

Note: this is the **vet's private workspace** — distinct from the public profile page at `/vet/:id` documented in the customer flow.

## Tabs

| Tab | Capability |
|---|---|
| Overview | Today's appointments, vaccinations-due, KPI counters (records / Rx issued) |
| Schedule | Editable 7-day weekly schedule table — Mon–Sun with slot lists |
| Medical Records | Full record list (Buddy, Luna, Rocky, Sky, Milo) with diagnosis, treatment, prescription, next visit |
| Vaccinations | Vaccination tracker per pet with "Remind" action |
| Prescriptions | Recent Rx list **+ inline "New prescription" form** (pet, drug, dosage, notes) |
| My Profile | Edit name/specialty/experience/fee/bio + "At a glance" infobox |

## Mock data

- `client/src/data/medicalRecords.ts` — **5 medical records** with diagnosis, treatment, prescriptions
- `client/src/data/vets.ts` — vet profile (also used by public `/vet/:id` page)

## Public vs private vet pages

| Route | Audience | File |
|---|---|---|
| `/vet/:id` | Customers — Wikipedia-style public profile | `client/src/pages/VetProfile.tsx` |
| `/vet-portal` | The vet themselves — workspace | `client/src/pages/admin/VetPortal.tsx` |

The "View public profile" button in the My Profile tab links from the private portal back to the public profile.

---

### Related docs
- [role-system.md](./role-system.md)
- [role-customer.md](./role-customer.md) — Customer-facing booking flow that hits this vet
- [features-notifications.md](./features-notifications.md) — Vaccination reminders share a data model
