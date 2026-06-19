import { PawPrint } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="text-center py-16 px-6">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-50 text-brand-500 grid place-items-center mb-4">
        {icon ?? <PawPrint className="w-8 h-8" />}
      </div>
      <h3 className="text-lg font-display font-semibold text-gray-900 mb-1">{title}</h3>
      {description && <p className="text-sm text-gray-600 max-w-sm mx-auto mb-5">{description}</p>}
      {action && <div className="flex justify-center">{action}</div>}
    </div>
  );
}
