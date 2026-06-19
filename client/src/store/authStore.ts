import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserRole } from '@/types';
import { supabase } from '@/lib/supabase';

interface AuthState {
  role: UserRole;
  name: string;
  email: string;
  isLoggedIn: boolean;
  /** Local demo-mode toggle: switch the viewing role without re-authenticating. */
  switchRole: (role: UserRole) => void;
  /** Real Supabase signup. Picks the chosen role and stores it as user_metadata. */
  signUpWithEmail: (
    email: string,
    password: string,
    role: UserRole,
  ) => Promise<{ error: string | null }>;
  /** Real Supabase signin. Reads role from user_metadata after success. */
  signInWithEmail: (
    email: string,
    password: string,
  ) => Promise<{ error: string | null }>;
  /** Sign out of Supabase and reset local state. */
  signOut: () => Promise<void>;
}

const personas: Record<UserRole, { name: string; email: string }> = {
  'super-admin': { name: 'Asha Krishnan', email: 'asha@petverse.com' },
  'store-manager': { name: 'Vikash Sharma', email: 'vikash@petverse.com' },
  employee: { name: 'Ravi Naidu', email: 'ravi@petverse.com' },
  veterinarian: { name: 'Dr. Anika Sharma', email: 'anika@petverse.com' },
  customer: { name: 'Alex Iyer', email: 'alex@example.com' },
};

const ALLOWED_ROLES: UserRole[] = [
  'super-admin',
  'store-manager',
  'employee',
  'veterinarian',
  'customer',
];

function roleFromMetadata(meta: Record<string, unknown> | null | undefined): UserRole {
  const r = (meta?.role as string | undefined) ?? 'customer';
  return (ALLOWED_ROLES as string[]).includes(r) ? (r as UserRole) : 'customer';
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      role: 'customer',
      ...personas.customer,
      isLoggedIn: false,

      switchRole: (role) => set({ role, ...personas[role] }),

      signUpWithEmail: async (email, password, role) => {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { role } },
        });
        if (error) return { error: error.message };
        // If email confirmation is enabled, session is null and the user needs to confirm.
        if (!data.session) {
          return {
            error:
              'Account created. Check your inbox for a confirmation email before signing in.',
          };
        }
        set({
          role,
          name: data.user?.email ?? personas[role].name,
          email: data.user?.email ?? '',
          isLoggedIn: true,
        });
        return { error: null };
      },

      signInWithEmail: async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) return { error: error.message };
        const role = roleFromMetadata(data.user?.user_metadata);
        set({
          role,
          name: data.user?.email ?? personas[role].name,
          email: data.user?.email ?? '',
          isLoggedIn: true,
        });
        return { error: null };
      },

      signOut: async () => {
        await supabase.auth.signOut();
        set({ isLoggedIn: false, role: 'customer', ...personas.customer });
      },
    }),
    { name: 'petverse-auth' },
  ),
);

/**
 * Bootstraps the auth store from Supabase on app start, and subscribes to
 * future session changes (sign-in, sign-out, token refresh, multi-tab sync).
 * Call once from main.tsx.
 */
export async function initAuthSync() {
  const { data } = await supabase.auth.getSession();
  if (data.session) {
    const user = data.session.user;
    const role = roleFromMetadata(user.user_metadata);
    useAuth.setState({
      role,
      name: user.email ?? personas[role].name,
      email: user.email ?? '',
      isLoggedIn: true,
    });
  }

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT' || !session) {
      useAuth.setState({
        isLoggedIn: false,
        role: 'customer',
        ...personas.customer,
      });
      return;
    }
    const role = roleFromMetadata(session.user.user_metadata);
    useAuth.setState({
      role,
      name: session.user.email ?? personas[role].name,
      email: session.user.email ?? '',
      isLoggedIn: true,
    });
  });
}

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
