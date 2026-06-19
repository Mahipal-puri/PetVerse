import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ClipboardList,
  Briefcase,
  Stethoscope,
  User as UserIcon,
  ChevronRight,
  ArrowLeft,
  type LucideIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ROLE_LABELS, ROLE_HOME, useAuth } from '@/store/authStore';
import { permissionMatrix, accessStyles, type AccessLevel } from '@/data/permissions';
import type { UserRole } from '@/types';
import { cn } from '@/lib/utils';

const roleOrder: UserRole[] = [
  'super-admin',
  'store-manager',
  'employee',
  'veterinarian',
  'customer',
];

const roleIcons: Record<UserRole, LucideIcon> = {
  'super-admin': ShieldCheck,
  'store-manager': ClipboardList,
  employee: Briefcase,
  veterinarian: Stethoscope,
  customer: UserIcon,
};

const roleAccent: Record<UserRole, string> = {
  'super-admin': 'from-rose-500 to-pink-500',
  'store-manager': 'from-blue-500 to-indigo-500',
  employee: 'from-amber-500 to-orange-500',
  veterinarian: 'from-emerald-500 to-teal-500',
  customer: 'from-brand-500 to-amber-500',
};

const roleBlurb: Record<UserRole, string> = {
  'super-admin': 'Root account. Owns platform settings, billing, security and every audit log.',
  'store-manager': 'Runs a branch. Owns inventory, orders, staff and adoption approvals.',
  employee: 'On the floor — handles stock counts, packing, grooming intake and customer help.',
  veterinarian: 'Owns medical records, prescriptions, vaccinations and consultation notes.',
  customer: 'Browses pets and products, books services and tracks their own orders.',
};

const legendOrder: AccessLevel[] = ['full', 'manage', 'partial', 'read', 'none'];

export function Permissions() {
  const currentRole = useAuth((s) => s.role);
  const [highlight, setHighlight] = useState<UserRole | 'all'>('all');

  return (
    <div className="bg-gray-50/60 min-h-screen pb-16">
      {/* Hero band */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-brand-900/60 text-white">
        <div className="container-pad py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-5"
          >
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-200 bg-white/5 rounded-full px-3 py-1 mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Role-Based Access Control
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                Who can do what on PetVerse
              </h1>
              <p className="text-white/75 mt-2 max-w-2xl">
                Every module is gated by role. This matrix is the source of truth — admin
                portals, route guards and the API will all enforce exactly this.
              </p>
            </div>

            {/* Quick action */}
            <Link to={ROLE_HOME[currentRole]}>
              <Button variant="secondary" className="!bg-white !text-gray-900 hover:!bg-white/90">
                Open my portal <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container-pad -mt-6">
        {/* Legend */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="text-gray-500 font-semibold">Legend:</span>
          {legendOrder.map((lvl) => (
            <span key={lvl} className="inline-flex items-center gap-2 text-gray-700">
              <span className={cn('w-2.5 h-2.5 rounded-full', accessStyles[lvl].dot)} />
              {accessStyles[lvl].legend}
            </span>
          ))}
        </div>

        {/* Role filter chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setHighlight('all')}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-xs font-semibold ring-1 transition-colors',
              highlight === 'all'
                ? 'bg-gray-900 text-white ring-gray-900'
                : 'bg-white text-gray-700 ring-gray-200 hover:ring-gray-400',
            )}
          >
            All roles
          </button>
          {roleOrder.map((r) => {
            const Icon = roleIcons[r];
            const isActive = highlight === r;
            return (
              <button
                key={r}
                onClick={() => setHighlight(r)}
                className={cn(
                  'px-3.5 py-1.5 rounded-full text-xs font-semibold ring-1 inline-flex items-center gap-1.5 transition-colors',
                  isActive
                    ? 'bg-gray-900 text-white ring-gray-900'
                    : 'bg-white text-gray-700 ring-gray-200 hover:ring-gray-400',
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {ROLE_LABELS[r]}
                {r === currentRole && (
                  <span className="text-[10px] uppercase tracking-wider ml-0.5 opacity-70">
                    you
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Matrix table */}
        <div className="mt-5 bg-white rounded-2xl border border-gray-100 shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-left font-semibold text-gray-700 px-5 py-4 min-w-[220px]">
                    Module
                  </th>
                  {roleOrder.map((r) => {
                    const Icon = roleIcons[r];
                    const dim = highlight !== 'all' && highlight !== r;
                    return (
                      <th
                        key={r}
                        className={cn(
                          'text-left font-semibold px-4 py-4 transition-opacity min-w-[150px]',
                          dim ? 'opacity-30' : 'opacity-100',
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              'grid place-items-center w-7 h-7 rounded-lg text-white bg-gradient-to-br',
                              roleAccent[r],
                            )}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-gray-900">{ROLE_LABELS[r]}</span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {permissionMatrix.map((row, i) => {
                  const RowIcon = row.icon;
                  return (
                    <tr
                      key={row.id}
                      className={cn(
                        'border-b border-gray-100 last:border-b-0',
                        i % 2 === 1 && 'bg-gray-50/40',
                      )}
                    >
                      <td className="px-5 py-4 align-top">
                        <div className="flex items-start gap-3">
                          <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex-shrink-0">
                            <RowIcon className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="font-semibold text-gray-900">{row.module}</p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              {row.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      {roleOrder.map((r) => {
                        const cell = row.access[r];
                        const styles = accessStyles[cell.level];
                        const dim = highlight !== 'all' && highlight !== r;
                        return (
                          <td
                            key={r}
                            className={cn(
                              'px-4 py-4 align-top transition-opacity',
                              dim ? 'opacity-30' : 'opacity-100',
                            )}
                          >
                            <span
                              title={cell.detail}
                              className={cn(
                                'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ring-inset',
                                styles.chip,
                              )}
                            >
                              <span className={cn('w-1.5 h-1.5 rounded-full', styles.dot)} />
                              {cell.label}
                            </span>
                            <p className="text-[11px] text-gray-500 mt-1.5 leading-snug">
                              {cell.detail}
                            </p>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Role cards */}
        <div className="mt-10">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-1">
            Five roles, one platform
          </h2>
          <p className="text-gray-600 mb-6">
            Each role lands on its own portal after sign-in. Use the switcher (bottom-left) to
            preview them.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {roleOrder.map((r) => {
              const Icon = roleIcons[r];
              const fullCount = permissionMatrix.filter(
                (row) => row.access[r].level === 'full',
              ).length;
              return (
                <div
                  key={r}
                  className="bg-white rounded-2xl border border-gray-100 shadow-soft overflow-hidden flex flex-col"
                >
                  <div
                    className={cn('h-2 bg-gradient-to-r', roleAccent[r])}
                  />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={cn(
                          'grid place-items-center w-10 h-10 rounded-xl text-white bg-gradient-to-br',
                          roleAccent[r],
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="font-display font-semibold text-gray-900">
                          {ROLE_LABELS[r]}
                        </p>
                        {r === currentRole && (
                          <Badge color="orange" className="!py-0.5 mt-0.5">
                            current
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed flex-1">
                      {roleBlurb[r]}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                      <span className="text-gray-500">
                        <span className="font-semibold text-emerald-700">{fullCount}</span> of{' '}
                        {permissionMatrix.length} modules full
                      </span>
                      <Link
                        to={ROLE_HOME[r]}
                        className="text-brand-600 hover:text-brand-700 font-semibold inline-flex items-center gap-0.5"
                      >
                        Portal <ChevronRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-10 bg-amber-50/70 border border-amber-200 rounded-2xl p-5 text-sm text-amber-900">
          <strong className="font-semibold">Note —</strong> this prototype enforces guards in the
          frontend only (<code className="bg-white/60 rounded px-1">RoleGuard</code>). In
          production the same matrix would be enforced server-side on every API endpoint.
        </div>
      </div>
    </div>
  );
}
