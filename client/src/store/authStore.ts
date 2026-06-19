import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserRole } from '@/types';

interface AuthState {
  role: UserRole;
  name: string;
  email: string;
  isLoggedIn: boolean;
  switchRole: (role: UserRole) => void;
  signIn: (role: UserRole) => void;
  signOut: () => void;
}

const personas: Record<UserRole, { name: string; email: string }> = {
  'super-admin': { name: 'Asha Krishnan', email: 'asha@petverse.com' },
  'store-manager': { name: 'Vikash Sharma', email: 'vikash@petverse.com' },
  employee: { name: 'Ravi Naidu', email: 'ravi@petverse.com' },
  veterinarian: { name: 'Dr. Anika Sharma', email: 'anika@petverse.com' },
  customer: { name: 'Alex Iyer', email: 'alex@example.com' },
};

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      role: 'customer',
      ...personas.customer,
      isLoggedIn: false,
      switchRole: (role) => set({ role, ...personas[role] }),
      signIn: (role) => set({ role, ...personas[role], isLoggedIn: true }),
      signOut: () =>
        set({
          isLoggedIn: false,
          role: 'customer',
          ...personas.customer,
        }),
    }),
    { name: 'petverse-auth' },
  ),
);

export const ROLE_LABELS: Record<UserRole, string> = {
  'super-admin': 'Super Admin',
  'store-manager': 'Store Manager',
  employee: 'Employee',
  veterinarian: 'Veterinarian',
  customer: 'Customer',
};

export const ROLE_HOME: Record<UserRole, string> = {
  'super-admin': '/admin',
  'store-manager': '/manager',
  employee: '/staff',
  veterinarian: '/vet-portal',
  customer: '/dashboard',
};

/** Shared demo credentials — same for every role */
export const DEMO_CREDENTIALS = {
  username: 'demo',
  password: 'demo123',
};
