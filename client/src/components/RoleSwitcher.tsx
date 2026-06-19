import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ShieldCheck,
  ClipboardList,
  Briefcase,
  Stethoscope,
  User,
  ChevronUp,
  LogOut,
  type LucideIcon,
} from 'lucide-react';
import { useAuth, ROLE_LABELS, ROLE_HOME } from '@/store/authStore';
import type { UserRole } from '@/types';
import { cn } from '@/lib/utils';

const roleIcons: Record<UserRole, LucideIcon> = {
  'super-admin': ShieldCheck,
  'store-manager': ClipboardList,
  employee: Briefcase,
  veterinarian: Stethoscope,
  customer: User,
};

const roleColors: Record<UserRole, string> = {
  'super-admin': 'bg-rose-500',
  'store-manager': 'bg-blue-500',
  employee: 'bg-amber-500',
  veterinarian: 'bg-emerald-500',
  customer: 'bg-brand-500',
};

const roles: UserRole[] = [
  'super-admin',
  'store-manager',
  'employee',
  'veterinarian',
  'customer',
];

export function RoleSwitcher() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const role = useAuth((s) => s.role);
  const name = useAuth((s) => s.name);
  const switchRole = useAuth((s) => s.switchRole);
  const signOut = useAuth((s) => s.signOut);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const Icon = roleIcons[role];

  function pickRole(r: UserRole) {
    switchRole(r);
    setOpen(false);
    // If the user is sitting on another role's dashboard, navigate to the new role's home
    const isOnAnyDashboard =
      location.pathname.startsWith('/admin') ||
      location.pathname.startsWith('/manager') ||
      location.pathname.startsWith('/staff') ||
      location.pathname.startsWith('/vet-portal') ||
      location.pathname.startsWith('/dashboard');
    if (isOnAnyDashboard) navigate(ROLE_HOME[r]);
  }

  return (
    <div ref={ref} className="fixed bottom-5 left-5 z-[60]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full mb-3 left-0 w-72 bg-white rounded-2xl shadow-soft-lg border border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white">
              <p className="text-[10px] font-bold uppercase tracking-wide text-gray-500">
                Demo · Switch role
              </p>
              <p className="text-sm text-gray-700 mt-0.5">
                Preview the platform as a different user
              </p>
            </div>
            <ul>
              {roles.map((r) => {
                const RIcon = roleIcons[r];
                const active = r === role;
                return (
                  <li key={r}>
                    <button
                      onClick={() => pickRole(r)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0',
                        active && 'bg-brand-50/40',
                      )}
                    >
                      <span
                        className={cn(
                          'w-9 h-9 rounded-xl grid place-items-center text-white flex-shrink-0',
                          roleColors[r],
                        )}
                      >
                        <RIcon className="w-4 h-4" />
                      </span>
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-gray-900">{ROLE_LABELS[r]}</p>
                        <p className="text-xs text-gray-500">→ {ROLE_HOME[r]}</p>
                      </div>
                      {active && (
                        <span className="text-[10px] font-bold text-brand-600 uppercase">
                          Active
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold leading-none">
                  Signed in as
                </p>
                <p className="text-xs text-gray-700 font-semibold truncate mt-0.5">
                  {name}
                </p>
              </div>
              <button
                onClick={async () => {
                  await signOut();
                  setOpen(false);
                  navigate('/welcome');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 hover:text-rose-800 bg-white hover:bg-rose-50 ring-1 ring-rose-200 px-2.5 py-1.5 rounded-lg transition-colors flex-shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-2 pl-2 pr-4 py-2 rounded-full shadow-soft-lg border border-gray-200 bg-white hover:shadow-xl transition-all',
        )}
      >
        <span
          className={cn(
            'w-7 h-7 rounded-full grid place-items-center text-white',
            roleColors[role],
          )}
        >
          <Icon className="w-3.5 h-3.5" />
        </span>
        <span className="text-left">
          <span className="block text-[10px] uppercase tracking-wide text-gray-500 font-bold leading-none">
            Viewing as
          </span>
          <span className="block text-sm font-semibold text-gray-900 leading-tight">
            {ROLE_LABELS[role]}
          </span>
        </span>
        <ChevronUp
          className={cn('w-4 h-4 text-gray-400 transition-transform', open && 'rotate-180')}
        />
      </button>
    </div>
  );
}
