import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Calendar,
  PawPrint,
  Heart,
  User,
  ChevronRight,
  Bell,
  Sparkles,
  Syringe,
  AlertTriangle,
  type LucideIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/EmptyState';
import { pets } from '@/data/pets';
import { orders } from '@/data/orders';
import { useNotifications } from '@/store/notificationStore';
import type { NotificationType } from '@/types';
import { formatINR, cn } from '@/lib/utils';

type Tab =
  | 'orders'
  | 'bookings'
  | 'pets'
  | 'adoptions'
  | 'notifications'
  | 'ai'
  | 'profile';

const tabs: Array<{ id: Tab; label: string; icon: LucideIcon }> = [
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'bookings', label: 'Bookings', icon: Calendar },
  { id: 'pets', label: 'My Pets', icon: PawPrint },
  { id: 'adoptions', label: 'Adoptions', icon: Heart },
  { id: 'notifications', label: 'Alerts', icon: Bell },
  { id: 'ai', label: 'AI Health', icon: Sparkles },
  { id: 'profile', label: 'Profile', icon: User },
];

const mockBookings = [
  {
    id: 'BK-2042',
    type: 'Grooming · Spa Package',
    date: '20 Jun 2026',
    time: '11:00',
    status: 'Confirmed' as const,
  },
  {
    id: 'BK-2031',
    type: 'Vet · Dr. Anika Sharma',
    date: '25 Jun 2026',
    time: '14:00',
    status: 'Upcoming' as const,
  },
];

const mockAdoptions = [
  {
    id: 'AD-201',
    petName: 'Charlie',
    status: 'Under review' as const,
    submitted: '12 Jun 2026',
  },
];

const healthReminders = [
  {
    pet: 'Buddy',
    task: 'Rabies booster',
    due: 'In 3 days',
    urgency: 'soon' as const,
  },
  {
    pet: 'Buddy',
    task: 'Deworming',
    due: 'In 6 weeks',
    urgency: 'later' as const,
  },
  {
    pet: 'Luna',
    task: 'Annual checkup',
    due: 'In 2 weeks',
    urgency: 'later' as const,
  },
];

const aiTips = [
  'Buddy is overdue for a play break — try 30 min of fetch today!',
  'Try mixing in salmon-based food to support Luna\'s coat health.',
  'Heat advisory in Bengaluru this week — keep pets hydrated.',
];

const notificationColors: Record<NotificationType, string> = {
  vaccination: 'bg-emerald-50 text-emerald-700',
  order: 'bg-blue-50 text-blue-700',
  appointment: 'bg-brand-50 text-brand-700',
  stock: 'bg-amber-50 text-amber-700',
  adoption: 'bg-rose-50 text-rose-700',
  system: 'bg-gray-100 text-gray-700',
};

export function Dashboard() {
  const [tab, setTab] = useState<Tab>('orders');
  const notifications = useNotifications((s) => s.items);
  const markAllRead = useNotifications((s) => s.markAllRead);

  return (
    <div className="container-pad py-10">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-1">My Dashboard</h1>
        <p className="text-gray-600">
          Hi Alex — here's everything happening with your pets and orders.
        </p>
      </div>

      <div className="grid lg:grid-cols-[240px_1fr] gap-8">
        <aside>
          <nav className="bg-white rounded-2xl border border-gray-100 shadow-soft p-2 flex lg:flex-col gap-1 overflow-auto">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors text-left flex-1 lg:flex-none whitespace-nowrap',
                    active ? 'bg-brand-50 text-brand-700' : 'text-gray-700 hover:bg-gray-50',
                  )}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div>
          {tab === 'orders' && (
            <Section title="Recent Orders">
              {orders.length === 0 ? (
                <EmptyState title="No orders yet" />
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => (
                    <Link
                      key={o.id}
                      to={`/orders/${o.id}`}
                      className="flex items-center justify-between gap-4 p-4 bg-gray-50 rounded-xl hover:bg-brand-50/50 hover:ring-1 hover:ring-brand-200 transition-all group"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">{o.id}</p>
                        <p className="text-sm text-gray-500">
                          {o.date} · {o.items.length} items
                        </p>
                      </div>
                      <div className="text-right flex items-center gap-3">
                        <div>
                          <Badge
                            color={
                              o.status === 'Delivered'
                                ? 'emerald'
                                : o.status === 'Cancelled'
                                  ? 'red'
                                  : 'orange'
                            }
                          >
                            {o.status}
                          </Badge>
                          <p className="font-bold mt-1">{formatINR(o.total)}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-brand-500 group-hover:translate-x-1 transition-all" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </Section>
          )}

          {tab === 'bookings' && (
            <Section title="Bookings">
              <div className="space-y-3">
                {mockBookings.map((b) => (
                  <Row
                    key={b.id}
                    left={
                      <>
                        <p className="font-semibold text-gray-900">{b.type}</p>
                        <p className="text-sm text-gray-500">
                          {b.date} · {b.time}
                        </p>
                      </>
                    }
                    right={
                      <Badge color={b.status === 'Confirmed' ? 'emerald' : 'blue'}>
                        {b.status}
                      </Badge>
                    }
                  />
                ))}
              </div>
            </Section>
          )}

          {tab === 'pets' && (
            <Section title="My Pets">
              <div className="grid sm:grid-cols-2 gap-4">
                {pets.slice(0, 2).map((p) => (
                  <Link
                    key={p.id}
                    to={`/pets/${p.id}`}
                    className="flex gap-3 p-4 bg-white rounded-2xl border border-gray-100 shadow-soft hover:shadow-soft-lg transition-shadow"
                  >
                    <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{p.name}</p>
                      <p className="text-sm text-gray-500">
                        {p.breed} · {p.age}
                      </p>
                      <p className="text-xs text-emerald-600 font-semibold mt-1">
                        Vaccinations up to date
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300 self-center" />
                  </Link>
                ))}
              </div>
            </Section>
          )}

          {tab === 'adoptions' && (
            <Section title="Adoption Requests">
              <div className="space-y-3">
                {mockAdoptions.map((a) => (
                  <Row
                    key={a.id}
                    left={
                      <>
                        <p className="font-semibold text-gray-900">Request for {a.petName}</p>
                        <p className="text-sm text-gray-500">Submitted {a.submitted}</p>
                      </>
                    }
                    right={<Badge color="orange">{a.status}</Badge>}
                  />
                ))}
              </div>
            </Section>
          )}

          {tab === 'notifications' && (
            <Section
              title="Alerts & Notifications"
              right={
                notifications.some((n) => !n.read) && (
                  <button
                    onClick={markAllRead}
                    className="text-sm font-semibold text-brand-600 hover:underline"
                  >
                    Mark all read
                  </button>
                )
              }
            >
              <ul className="divide-y divide-gray-100">
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className={cn(
                      'flex gap-3 py-3',
                      !n.read && 'bg-brand-50/40 -mx-3 px-3 rounded-lg',
                    )}
                  >
                    <span
                      className={cn(
                        'flex-shrink-0 w-10 h-10 rounded-xl grid place-items-center text-xs font-bold uppercase',
                        notificationColors[n.type],
                      )}
                    >
                      {n.type.slice(0, 3)}
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{n.title}</p>
                      <p className="text-sm text-gray-600 mt-0.5">{n.body}</p>
                      <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                    </div>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0 mt-3" />
                    )}
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {tab === 'ai' && (
            <div className="space-y-6">
              <Section title="Vaccination & Health Reminders">
                <ul className="space-y-3">
                  {healthReminders.map((r, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between gap-4 p-4 bg-emerald-50/40 border border-emerald-100 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 grid place-items-center">
                          {r.urgency === 'soon' ? (
                            <AlertTriangle className="w-5 h-5" />
                          ) : (
                            <Syringe className="w-5 h-5" />
                          )}
                        </span>
                        <div>
                          <p className="font-semibold text-sm">
                            {r.task} <span className="text-gray-500">· {r.pet}</span>
                          </p>
                          <p className="text-xs text-gray-600 mt-0.5">{r.due}</p>
                        </div>
                      </div>
                      <Link to="/vet">
                        <Button size="sm" variant={r.urgency === 'soon' ? 'primary' : 'outline'}>
                          Book vet
                        </Button>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="AI Care Tips">
                <ul className="space-y-2">
                  {aiTips.map((t, i) => (
                    <li
                      key={i}
                      className="flex gap-3 p-3 bg-gradient-to-r from-brand-50 to-amber-50 rounded-xl text-sm"
                    >
                      <Sparkles className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-gray-500 mt-4">
                  Tips are generated by PetCare-AI. They are guidance only and don't replace
                  veterinary advice.
                </p>
              </Section>
            </div>
          )}

          {tab === 'profile' && (
            <div className="space-y-6">
              <Section title="Profile">
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <ProfileRow label="Name" value="Alex Iyer" />
                  <ProfileRow label="Email" value="alex@example.com" />
                  <ProfileRow label="Phone" value="+91 98xxx 12345" />
                  <ProfileRow label="City" value="Bengaluru" />
                </div>
                <Button variant="outline" className="mt-6">
                  Edit profile
                </Button>
              </Section>

              <Section title="Notification Preferences">
                <PrefRow label="Order updates" defaultOn />
                <PrefRow label="Appointment reminders" defaultOn />
                <PrefRow label="Vaccination reminders" defaultOn />
                <PrefRow label="Promotional emails" />
                <PrefRow label="SMS notifications" defaultOn />
              </Section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  right,
  children,
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6">
      <div className="flex items-center justify-between mb-5 gap-3">
        <h2 className="font-display font-semibold text-xl">{title}</h2>
        {right}
      </div>
      {children}
    </div>
  );
}

function Row({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 p-4 bg-gray-50 rounded-xl">
      <div>{left}</div>
      <div className="text-right">{right}</div>
    </div>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 bg-gray-50 rounded-xl">
      <p className="text-xs uppercase tracking-wide text-gray-500 mb-0.5">{label}</p>
      <p className="font-semibold text-gray-900">{value}</p>
    </div>
  );
}

function PrefRow({ label, defaultOn = false }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm">{label}</span>
      <button
        onClick={() => setOn((v) => !v)}
        role="switch"
        aria-checked={on}
        className={cn(
          'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
          on ? 'bg-brand-500' : 'bg-gray-200',
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform',
            on ? 'translate-x-6' : 'translate-x-1',
          )}
        />
      </button>
    </div>
  );
}
