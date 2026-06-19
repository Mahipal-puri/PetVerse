import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth, ROLE_LABELS, ROLE_HOME } from '@/store/authStore';
import type { UserRole } from '@/types';

interface RoleGuardProps {
  allow: UserRole[];
  children: ReactNode;
}

export function RoleGuard({ allow, children }: RoleGuardProps) {
  const role = useAuth((s) => s.role);

  if (allow.includes(role)) {
    return <>{children}</>;
  }

  return (
    <div className="container-pad py-16">
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-gray-100 shadow-soft p-10 text-center">
        <span className="inline-grid place-items-center w-14 h-14 rounded-2xl bg-red-50 text-red-500 mb-4">
          <ShieldAlert className="w-7 h-7" />
        </span>
        <h1 className="text-xl font-display font-bold text-gray-900 mb-2">
          Access restricted
        </h1>
        <p className="text-sm text-gray-600 mb-6">
          You're viewing as <span className="font-semibold">{ROLE_LABELS[role]}</span>. This area
          requires one of: {allow.map((r) => ROLE_LABELS[r]).join(', ')}.
        </p>
        <p className="text-xs text-gray-500 mb-5">
          Use the role switcher (bottom-left) to preview as another user.
        </p>
        <Link to={ROLE_HOME[role]}>
          <Button>Go to your dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
