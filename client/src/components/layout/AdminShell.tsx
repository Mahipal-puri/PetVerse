import { useState, type ReactNode } from 'react';
import { ShieldCheck, ClipboardList, Briefcase, Stethoscope, type LucideIcon } from 'lucide-react';
import { useAuth, ROLE_LABELS } from '@/store/authStore';
import type { UserRole } from '@/types';
import { cn } from '@/lib/utils';

interface AdminTab {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface AdminShellProps {
  role: UserRole;
  title: string;
  subtitle?: string;
  tabs: AdminTab[];
  /** id of the current tab */
  active: string;
  onChange: (id: string) => void;
  children: ReactNode;
}

const roleIcons: Record<UserRole, LucideIcon> = {
  'super-admin': ShieldCheck,
  'store-manager': ClipboardList,
  employee: Briefcase,
  veterinarian: Stethoscope,
  customer: Briefcase,
};

const roleAccent: Record<UserRole, string> = {
  'super-admin': 'from-rose-500 to-pink-500',
  'store-manager': 'from-blue-500 to-indigo-500',
  employee: 'from-amber-500 to-orange-500',
  veterinarian: 'from-emerald-500 to-teal-500',
  customer: 'from-brand-500 to-amber-500',
};

export function AdminShell({
  role,
  title,
  subtitle,
  tabs,
  active,
  onChange,
  children,
}: AdminShellProps) {
  const name = useAuth((s) => s.name);
  const RoleIcon = roleIcons[role];

  return (
    <div className="bg-gray-50/60 min-h-screen">
      {/* Header band */}
      <div className={cn('bg-gradient-to-r text-white', roleAccent[role])}>
        <div className="container-pad py-7">
          <div className="flex items-center gap-3 text-white/90 text-sm font-semibold mb-2">
            <span className="w-7 h-7 rounded-lg bg-white/15 grid place-items-center">
              <RoleIcon className="w-4 h-4" />
            </span>
            {ROLE_LABELS[role]} portal
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
            {title}
          </h1>
          {subtitle && <p className="text-white/85 mt-1.5">{subtitle}</p>}
          <p className="text-xs text-white/70 mt-3">
            Signed in as <span className="font-semibold">{name}</span>
          </p>
        </div>
      </div>

      <div className="container-pad py-8">
        <div className="grid lg:grid-cols-[240px_1fr] gap-6">
          <aside>
            <nav className="bg-white rounded-2xl border border-gray-100 shadow-soft p-2 flex lg:flex-col gap-1 overflow-auto">
              {tabs.map((t) => {
                const Icon = t.icon;
                const isActive = t.id === active;
                return (
                  <button
                    key={t.id}
                    onClick={() => onChange(t.id)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors text-left flex-1 lg:flex-none whitespace-nowrap',
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-gray-700 hover:bg-gray-50',
                    )}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {t.label}
                  </button>
                );
              })}
            </nav>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  color = 'bg-brand-50 text-brand-600',
}: {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  color?: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-5">
      <div className="flex items-center justify-between mb-3">
        <span className={cn('w-10 h-10 rounded-xl grid place-items-center', color)}>
          <Icon className="w-5 h-5" />
        </span>
        {hint && (
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
            {hint}
          </span>
        )}
      </div>
      <p className="text-2xl font-display font-extrabold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export function PanelCard({ title, right, children }: { title: string; right?: ReactNode; children: ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6">
      <div className="flex items-center justify-between mb-4 gap-3">
        <h2 className="font-display font-semibold text-lg">{title}</h2>
        {right}
      </div>
      {children}
    </div>
  );
}
