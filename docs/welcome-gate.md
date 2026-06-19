# Welcome Gate (Role Sign-In)

> Full-screen role-picker shown the first time someone opens the site. Same demo credentials work for all 5 roles.

[← Back to INDEX](./INDEX.md) · [pet.md](../pet.md)

---

## Why

The app supports 5 roles, each with its own portal. The previous flow defaulted everyone to `customer` and made them hunt for the bottom-left switcher to see other portals. Per user request, the site now opens with a single screen that:

1. Asks which role to enter as.
2. Shows one shared username + password (so anyone can try every role).
3. Drops the user straight into the matching dashboard.

## Files

| File | Purpose |
|---|---|
| `client/src/store/authStore.ts` | Adds `isLoggedIn`, `signIn(role)`, `signOut()` and `DEMO_CREDENTIALS` (`demo` / `demo123`) |
| `client/src/pages/Welcome.tsx` | The `/welcome` page itself — 2-column hero + role list + shared-credentials banner + form |
| `client/src/App.tsx` | New `<AppGate>` wrapper — redirects to `/welcome` whenever `isLoggedIn === false` |
| `client/src/components/RoleSwitcher.tsx` | Dropdown footer now shows "Signed in as {name}" + a Sign out button |

## Shared credentials

```
Username: demo
Password: demo123
```

These are exported from `authStore.ts` as `DEMO_CREDENTIALS` and rendered as click-to-copy pills on the Welcome page so they cannot be missed. The Welcome form's username and password fields are pre-filled with them.

## Gate flow

`AppGate` in `App.tsx` runs before the regular layout (Navbar/Footer/Routes):

```ts
if (!isLoggedIn) {
  if (location.pathname === '/welcome') return <Welcome />;
  return <Navigate to="/welcome" replace />;
}
if (location.pathname === '/welcome') return <Navigate to="/" replace />;
return <MainApp />;
```

So:

- Any URL while signed out → redirected to `/welcome`.
- Hitting `/welcome` while already signed in → bounced back to `/`.
- The `isLoggedIn` flag lives in `petverse-auth` localStorage, so a refresh keeps you logged in.

## Sign-in

The form calls `signIn(picked)` which:

1. Sets `role` to the picked role and pulls the matching persona name/email from the `personas` map.
2. Flips `isLoggedIn` to `true`.
3. The Welcome page then `navigate(ROLE_HOME[picked])` — customers land on `/dashboard`, super admins on `/admin`, etc.

If credentials don't match `demo` / `demo123` an inline error is shown.

## Sign-out

From the bottom-left **RoleSwitcher** dropdown, the new footer row has a "Sign out" button. It calls `signOut()` (which resets to `customer` + `isLoggedIn=false`) and navigates back to `/welcome`.

This is also a soft "reset demo" — pick a different role on the next sign-in to see another portal.

## Role switching vs sign-in

These are separate actions:

| Action | Effect on `isLoggedIn` | Where |
|---|---|---|
| `signIn(role)` | flips to `true`, sets role + persona | Welcome page form |
| `switchRole(role)` | unchanged | RoleSwitcher dropdown (top section) |
| `signOut()` | flips to `false`, resets role to `customer` | RoleSwitcher dropdown (footer) |

`switchRole` is the existing "preview another role without re-logging in" affordance. `signIn` and `signOut` are the new gate-aware actions.

---

### Related docs

- [role-system.md](./role-system.md) — `useAuth`, `RoleGuard`, `RoleSwitcher` foundation
- [role-permissions.md](./role-permissions.md) — what each role can do once they're in
