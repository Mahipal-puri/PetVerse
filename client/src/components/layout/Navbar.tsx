import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  PawPrint,
  ShoppingCart,
  Menu,
  X,
  Heart,
  LayoutDashboard,
  ShieldCheck,
  ClipboardList,
  Briefcase,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { NotificationBell } from '@/components/NotificationBell';
import { useCart } from '@/store/cartStore';
import { useWishlist } from '@/store/wishlistStore';
import { useAuth, ROLE_HOME, ROLE_LABELS } from '@/store/authStore';
import type { UserRole } from '@/types';
import { cn } from '@/lib/utils';

const customerLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/pets', label: 'Pets' },
  { to: '/find-pet', label: 'Find Pet' },
  { to: '/adoption', label: 'Adoption' },
  { to: '/grooming', label: 'Grooming' },
  { to: '/vet', label: 'Vet' },
];

const staffLinks: Record<Exclude<UserRole, 'customer'>, Array<{ to: string; label: string }>> = {
  'super-admin': [
    { to: '/admin', label: 'Dashboard' },
    { to: '/manager', label: 'Manager view' },
    { to: '/vet-portal', label: 'Vet portal' },
    { to: '/staff', label: 'Staff view' },
  ],
  'store-manager': [
    { to: '/manager', label: 'Operations' },
    { to: '/staff', label: 'Team' },
    { to: '/pets', label: 'Storefront' },
  ],
  employee: [
    { to: '/staff', label: 'My tasks' },
    { to: '/pets', label: 'Storefront' },
  ],
  veterinarian: [
    { to: '/vet-portal', label: 'My portal' },
    { to: '/vet', label: 'Public profile' },
  ],
};

const portalIcons: Record<UserRole, LucideIcon> = {
  'super-admin': ShieldCheck,
  'store-manager': ClipboardList,
  employee: Briefcase,
  veterinarian: Stethoscope,
  customer: LayoutDashboard,
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const cartCount = useCart((s) => s.items.reduce((sum, i) => sum + i.qty, 0));
  const wishCount = useWishlist((s) => s.ids.length);
  const role = useAuth((s) => s.role);

  const links = role === 'customer' ? customerLinks : staffLinks[role];
  const isCustomer = role === 'customer';
  const PortalIcon = portalIcons[role];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container-pad">
        <div className="flex h-16 items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand-500 text-white">
              <PawPrint className="w-5 h-5" />
            </span>
            <span className="text-xl font-display font-bold text-gray-900">PetVerse</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    'px-3 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50',
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            {isCustomer && (
              <>
                <NotificationBell />
                <Link
                  to="/wishlist"
                  className="relative grid place-items-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Wishlist"
                >
                  <Heart className="w-5 h-5 text-gray-700" />
                  {wishCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 grid place-items-center w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold ring-2 ring-white">
                      {wishCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/cart"
                  className="relative grid place-items-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Cart"
                >
                  <ShoppingCart className="w-5 h-5 text-gray-700" />
                  {cartCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 grid place-items-center w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-bold ring-2 ring-white">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </>
            )}

            <Link to={ROLE_HOME[role]} className="hidden sm:block ml-1">
              <Button variant={isCustomer ? 'outline' : 'primary'} size="sm" className="gap-2">
                <PortalIcon className="w-4 h-4" />
                {isCustomer ? 'My Dashboard' : `${ROLE_LABELS[role]} portal`}
              </Button>
            </Link>

            <button
              className="lg:hidden grid place-items-center w-10 h-10 rounded-full hover:bg-gray-100"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden pb-4 flex flex-col gap-1 border-t border-gray-100 pt-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-2.5 rounded-xl text-sm font-medium',
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-gray-700 hover:bg-gray-50',
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to={ROLE_HOME[role]}
              onClick={() => setOpen(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 sm:hidden flex items-center gap-2"
            >
              <PortalIcon className="w-4 h-4" />
              {isCustomer ? 'My Dashboard' : `${ROLE_LABELS[role]} portal`}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

