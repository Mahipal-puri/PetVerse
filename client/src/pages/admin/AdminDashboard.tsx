import { useState } from 'react';
import {
  Activity,
  Users as UsersIcon,
  BarChart3,
  CreditCard,
  ShieldCheck,
  Settings as SettingsIcon,
  Plug,
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  ShoppingCart,
  PawPrint,
  Heart,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminShell, PanelCard, StatCard } from '@/components/layout/AdminShell';
import { RoleGuard } from '@/components/RoleGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { users } from '@/data/users';
import { auditLog } from '@/data/auditLog';
import { orders } from '@/data/orders';
import { ROLE_LABELS } from '@/store/authStore';
import type { UserRole } from '@/types';
import { cn, formatINR } from '@/lib/utils';

type Tab =
  | 'overview'
  | 'users'
  | 'reports'
  | 'payments'
  | 'security'
  | 'integrations'
  | 'settings';

const tabs = [
  { id: 'overview' as const, label: 'Overview', icon: Activity },
  { id: 'users' as const, label: 'Users', icon: UsersIcon },
  { id: 'reports' as const, label: 'Reports', icon: BarChart3 },
  { id: 'payments' as const, label: 'Payments', icon: CreditCard },
  { id: 'security' as const, label: 'Security', icon: ShieldCheck },
  { id: 'integrations' as const, label: 'Integrations', icon: Plug },
  { id: 'settings' as const, label: 'Settings', icon: SettingsIcon },
];

const roleColors: Record<UserRole, 'orange' | 'blue' | 'gray' | 'emerald' | 'red'> = {
  'super-admin': 'red',
  'store-manager': 'blue',
  employee: 'orange',
  veterinarian: 'emerald',
  customer: 'gray',
};

const revenueByMonth = [
  { m: 'Jan', v: 220000 },
  { m: 'Feb', v: 260000 },
  { m: 'Mar', v: 290000 },
  { m: 'Apr', v: 320000 },
  { m: 'May', v: 380000 },
  { m: 'Jun', v: 440000 },
];

export function AdminDashboard() {
  return (
    <RoleGuard allow={['super-admin']}>
      <AdminInner />
    </RoleGuard>
  );
}

function AdminInner() {
  const [tab, setTab] = useState<Tab>('overview');

  return (
    <AdminShell
      role="super-admin"
      title="Platform Overview"
      subtitle="Full control of users, payments, security and global settings."
      tabs={tabs}
      active={tab}
      onChange={(id) => setTab(id as Tab)}
    >
      {tab === 'overview' && <Overview />}
      {tab === 'users' && <UsersPanel />}
      {tab === 'reports' && <ReportsPanel />}
      {tab === 'payments' && <PaymentsPanel />}
      {tab === 'security' && <SecurityPanel />}
      {tab === 'integrations' && <IntegrationsPanel />}
      {tab === 'settings' && <SettingsPanel />}
    </AdminShell>
  );
}

function Overview() {
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Revenue (30d)"
          value={formatINR(totalRevenue * 12)}
          hint="+18%"
          icon={IndianRupee}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Orders (30d)"
          value="486"
          hint="+12%"
          icon={ShoppingCart}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Active users"
          value={String(users.filter((u) => u.active).length * 124)}
          hint="+5%"
          icon={UsersIcon}
          color="bg-brand-50 text-brand-600"
        />
        <StatCard
          label="Pets adopted"
          value="36"
          hint="+9%"
          icon={Heart}
          color="bg-rose-50 text-rose-600"
        />
      </div>

      <PanelCard title="Revenue trend (last 6 months)">
        <BarChart data={revenueByMonth} format={formatINR} />
      </PanelCard>

      <div className="grid lg:grid-cols-2 gap-6">
        <PanelCard title="Latest audit activity">
          <ul className="space-y-2">
            {auditLog.slice(0, 4).map((e) => (
              <AuditRow key={e.id} entry={e} />
            ))}
          </ul>
        </PanelCard>
        <PanelCard title="System health">
          <ul className="space-y-3 text-sm">
            <HealthRow ok label="API uptime" value="99.98%" />
            <HealthRow ok label="Payment webhooks" value="All received" />
            <HealthRow warning label="Inventory alerts" value="2 low-stock SKUs" />
            <HealthRow ok label="Cloudinary CDN" value="Healthy" />
            <HealthRow ok label="MongoDB replica lag" value="< 5 ms" />
          </ul>
        </PanelCard>
      </div>
    </div>
  );
}

function UsersPanel() {
  return (
    <PanelCard
      title="All users"
      right={
        <Button size="sm">
          <UsersIcon className="w-4 h-4" /> Invite
        </Button>
      }
    >
      <div className="overflow-x-auto -mx-6">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-3 font-semibold">Name</th>
              <th className="text-left px-6 py-3 font-semibold">Role</th>
              <th className="text-left px-6 py-3 font-semibold">Joined</th>
              <th className="text-left px-6 py-3 font-semibold">Last seen</th>
              <th className="text-left px-6 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    {u.avatar ? (
                      <img src={u.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold text-xs">
                        {u.name.charAt(0)}
                      </span>
                    )}
                    <div>
                      <p className="font-semibold text-gray-900 leading-tight">{u.name}</p>
                      <p className="text-xs text-gray-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3.5">
                  <Badge color={roleColors[u.role]}>{ROLE_LABELS[u.role]}</Badge>
                </td>
                <td className="px-6 py-3.5 text-gray-600">{u.joinedOn}</td>
                <td className="px-6 py-3.5 text-gray-600">{u.lastSeen}</td>
                <td className="px-6 py-3.5">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 text-xs font-semibold',
                      u.active ? 'text-emerald-600' : 'text-gray-400',
                    )}
                  >
                    <span
                      className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        u.active ? 'bg-emerald-500' : 'bg-gray-300',
                      )}
                    />
                    {u.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PanelCard>
  );
}

function ReportsPanel() {
  return (
    <div className="space-y-6">
      <PanelCard title="Sales by channel">
        <BarChart
          data={[
            { m: 'Website', v: 1240000 },
            { m: 'In-store', v: 480000 },
            { m: 'Partner stores', v: 220000 },
          ]}
          format={formatINR}
        />
      </PanelCard>
      <div className="grid lg:grid-cols-2 gap-6">
        <PanelCard title="Top categories">
          <ul className="space-y-2 text-sm">
            <CategoryRow label="Pet Food" pct={42} />
            <CategoryRow label="Accessories" pct={26} />
            <CategoryRow label="Toys" pct={18} />
            <CategoryRow label="Medicines" pct={9} />
            <CategoryRow label="Grooming" pct={5} />
          </ul>
        </PanelCard>
        <PanelCard title="Adoption funnel">
          <ul className="space-y-2 text-sm">
            <CategoryRow label="Browsed adoption page" pct={100} color="bg-rose-200" />
            <CategoryRow label="Submitted request" pct={42} color="bg-rose-300" />
            <CategoryRow label="Approved" pct={28} color="bg-rose-400" />
            <CategoryRow label="Completed" pct={24} color="bg-rose-500" />
          </ul>
        </PanelCard>
      </div>
    </div>
  );
}

function PaymentsPanel() {
  return (
    <PanelCard
      title="Recent transactions"
      right={
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            Export CSV
          </Button>
          <Button size="sm">Refund</Button>
        </div>
      }
    >
      <table className="w-full text-sm">
        <thead className="text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
          <tr>
            <th className="text-left py-2.5 font-semibold">Txn ID</th>
            <th className="text-left py-2.5 font-semibold">Order</th>
            <th className="text-left py-2.5 font-semibold">Gateway</th>
            <th className="text-left py-2.5 font-semibold">Amount</th>
            <th className="text-left py-2.5 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o, i) => (
            <tr key={o.id} className="border-b border-gray-50">
              <td className="py-3 font-mono text-xs text-gray-600">
                pay_{Math.random().toString(36).slice(2, 14)}
              </td>
              <td className="py-3 font-semibold text-gray-900">{o.id}</td>
              <td className="py-3 capitalize text-gray-600">{o.paymentMethod}</td>
              <td className="py-3 font-semibold">{formatINR(o.total)}</td>
              <td className="py-3">
                <Badge color={i === 0 ? 'emerald' : i === 1 ? 'emerald' : 'orange'}>
                  Captured
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelCard>
  );
}

function SecurityPanel() {
  return (
    <div className="space-y-6">
      <PanelCard title="Audit log">
        <ul className="space-y-1">
          {auditLog.map((e) => (
            <AuditRow key={e.id} entry={e} />
          ))}
        </ul>
      </PanelCard>
      <PanelCard
        title="Role permissions matrix"
        right={
          <Link
            to="/permissions"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            View full matrix →
          </Link>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
              <tr>
                <th className="text-left py-2.5 px-2 font-semibold">Module</th>
                <th className="text-center px-2 font-semibold">Admin</th>
                <th className="text-center px-2 font-semibold">Manager</th>
                <th className="text-center px-2 font-semibold">Employee</th>
                <th className="text-center px-2 font-semibold">Vet</th>
                <th className="text-center px-2 font-semibold">Customer</th>
              </tr>
            </thead>
            <tbody>
              <MatrixRow module="Products & Inventory" cells={['Full', 'Full', 'Update', 'View', 'Browse']} />
              <MatrixRow module="Pet Health Records" cells={['Full', 'Manage', 'Limited', 'Full', 'Own pets']} />
              <MatrixRow module="Orders & Payments" cells={['Full', 'Manage', 'Process', '—', 'Own orders']} />
              <MatrixRow module="Adoptions" cells={['Full', 'Approve', 'Assist', 'Review health', 'Request']} />
              <MatrixRow module="Vet Appointments" cells={['Full', 'Manage', 'Assist', 'Full', 'Book']} />
              <MatrixRow module="System Settings" cells={['Full', 'Limited', '—', '—', '—']} />
            </tbody>
          </table>
        </div>
      </PanelCard>
    </div>
  );
}

function IntegrationsPanel() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <IntegrationCard name="Razorpay" status="Connected" desc="Payment gateway · India" />
      <IntegrationCard name="Stripe" status="Connected" desc="Payment gateway · International" />
      <IntegrationCard name="Cloudinary" status="Connected" desc="Image hosting & transformations" />
      <IntegrationCard name="Twilio SMS" status="Not connected" desc="SMS reminders & OTP" />
      <IntegrationCard name="SendGrid" status="Connected" desc="Transactional email" />
      <IntegrationCard name="Google Analytics" status="Connected" desc="Site analytics & traffic" />
    </div>
  );
}

function SettingsPanel() {
  return (
    <div className="space-y-6">
      <PanelCard title="Store configuration">
        <dl className="grid sm:grid-cols-2 gap-4 text-sm">
          <ConfigRow label="Store name" value="PetVerse" />
          <ConfigRow label="Default currency" value="INR (₹)" />
          <ConfigRow label="Time zone" value="Asia/Kolkata" />
          <ConfigRow label="Free shipping threshold" value="₹999" />
          <ConfigRow label="GST rate" value="5%" />
          <ConfigRow label="Order auto-cancel after" value="48 hours unpaid" />
        </dl>
      </PanelCard>
      <PanelCard title="Global feature flags">
        <ul className="text-sm divide-y divide-gray-100">
          <FlagRow label="AI Chatbot (PetCare-AI)" on />
          <FlagRow label="AI Pet Recommendation Quiz" on />
          <FlagRow label="Adoption module" on />
          <FlagRow label="Live stock alerts" on />
          <FlagRow label="Multi-store (SaaS)" />
        </ul>
      </PanelCard>
    </div>
  );
}

// ---------- helpers ----------

function BarChart({
  data,
  format,
}: {
  data: Array<{ m: string; v: number }>;
  format: (n: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.v));
  return (
    <div className="space-y-3">
      {data.map((d) => (
        <div key={d.m} className="flex items-center gap-3 text-sm">
          <span className="w-20 text-gray-600 font-medium">{d.m}</span>
          <div className="flex-1 h-7 bg-gray-100 rounded-lg overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-500 to-amber-400 rounded-lg flex items-center justify-end px-2 text-xs text-white font-bold transition-all"
              style={{ width: `${(d.v / max) * 100}%` }}
            >
              {format(d.v)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function CategoryRow({ label, pct, color = 'bg-brand-500' }: { label: string; pct: number; color?: string }) {
  return (
    <li className="space-y-1">
      <div className="flex justify-between">
        <span className="text-gray-700">{label}</span>
        <span className="text-gray-500 font-mono">{pct}%</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full', color)} style={{ width: `${pct}%` }} />
      </div>
    </li>
  );
}

function AuditRow({ entry }: { entry: (typeof auditLog)[number] }) {
  const Icon = entry.severity === 'critical' ? AlertTriangle : entry.severity === 'warning' ? AlertTriangle : ArrowUpRight;
  const color =
    entry.severity === 'critical'
      ? 'bg-red-50 text-red-600'
      : entry.severity === 'warning'
        ? 'bg-amber-50 text-amber-600'
        : 'bg-gray-100 text-gray-500';
  return (
    <li className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
      <span className={cn('w-7 h-7 rounded-lg grid place-items-center flex-shrink-0', color)}>
        <Icon className="w-3.5 h-3.5" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">
          {entry.action}
          {entry.target && <span className="text-gray-500"> · {entry.target}</span>}
        </p>
        <p className="text-xs text-gray-500 mt-0.5">
          {entry.actor} <span className="text-gray-400">({ROLE_LABELS[entry.role]})</span> · {entry.at}
        </p>
      </div>
    </li>
  );
}

function HealthRow({ label, value, ok, warning }: { label: string; value: string; ok?: boolean; warning?: boolean }) {
  const Icon = ok ? CheckCircle2 : warning ? AlertTriangle : XCircle;
  const color = ok ? 'text-emerald-600' : warning ? 'text-amber-600' : 'text-red-600';
  return (
    <li className="flex items-center justify-between py-1.5">
      <span className="text-gray-700 flex items-center gap-2">
        <Icon className={cn('w-4 h-4', color)} />
        {label}
      </span>
      <span className="text-gray-500 font-mono text-xs">{value}</span>
    </li>
  );
}

function MatrixRow({ module: m, cells }: { module: string; cells: string[] }) {
  return (
    <tr className="border-b border-gray-50">
      <td className="py-2.5 px-2 font-medium text-gray-900">{m}</td>
      {cells.map((c, i) => (
        <td key={i} className="text-center py-2.5 px-2 text-xs">
          {c === '—' ? <span className="text-gray-300">—</span> : <span className="text-gray-600">{c}</span>}
        </td>
      ))}
    </tr>
  );
}

function IntegrationCard({ name, status, desc }: { name: string; status: string; desc: string }) {
  const connected = status === 'Connected';
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-5">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-gray-500">{desc}</p>
        </div>
        <Badge color={connected ? 'emerald' : 'gray'}>{status}</Badge>
      </div>
      <Button
        size="sm"
        variant={connected ? 'outline' : 'primary'}
        className="mt-3 w-full"
      >
        {connected ? 'Manage' : 'Connect'}
      </Button>
    </div>
  );
}

function ConfigRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 bg-gray-50 rounded-xl">
      <dt className="text-xs uppercase tracking-wide text-gray-500 mb-0.5">{label}</dt>
      <dd className="font-semibold text-gray-900">{value}</dd>
    </div>
  );
}

function FlagRow({ label, on = false }: { label: string; on?: boolean }) {
  return (
    <li className="flex items-center justify-between py-3">
      <span>{label}</span>
      <span
        className={cn(
          'relative inline-flex h-6 w-11 items-center rounded-full',
          on ? 'bg-brand-500' : 'bg-gray-200',
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform',
            on ? 'translate-x-6' : 'translate-x-1',
          )}
        />
      </span>
    </li>
  );
}
