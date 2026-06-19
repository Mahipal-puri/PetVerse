import { useState } from 'react';
import {
  Activity,
  PawPrint,
  Box,
  Users as UsersIcon,
  Heart,
  Calendar,
  Package,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Eye,
} from 'lucide-react';
import { AdminShell, PanelCard, StatCard } from '@/components/layout/AdminShell';
import { RoleGuard } from '@/components/RoleGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { products } from '@/data/products';
import { pets } from '@/data/pets';
import { adoptionRequests as seed } from '@/data/adoptionRequests';
import { team } from '@/data/employees';
import { orders } from '@/data/orders';
import { vets } from '@/data/vets';
import { groomingServices } from '@/data/services';
import type { AdoptionRequest } from '@/types';
import { cn, formatINR } from '@/lib/utils';

type Tab =
  | 'overview'
  | 'pets'
  | 'inventory'
  | 'orders'
  | 'adoptions'
  | 'schedule'
  | 'team';

const tabs = [
  { id: 'overview' as const, label: 'Overview', icon: Activity },
  { id: 'pets' as const, label: 'Pets', icon: PawPrint },
  { id: 'inventory' as const, label: 'Inventory', icon: Box },
  { id: 'orders' as const, label: 'Orders', icon: Package },
  { id: 'adoptions' as const, label: 'Adoptions', icon: Heart },
  { id: 'schedule' as const, label: 'Services', icon: Calendar },
  { id: 'team' as const, label: 'Team', icon: UsersIcon },
];

export function ManagerDashboard() {
  return (
    <RoleGuard allow={['store-manager', 'super-admin']}>
      <ManagerInner />
    </RoleGuard>
  );
}

function ManagerInner() {
  const [tab, setTab] = useState<Tab>('overview');
  const [requests, setRequests] = useState<AdoptionRequest[]>(seed);

  function updateStatus(id: string, status: AdoptionRequest['status']) {
    setRequests((arr) => arr.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  return (
    <AdminShell
      role="store-manager"
      title="Daily Operations"
      subtitle="Approve adoptions, watch stock, schedule services and manage your team."
      tabs={tabs}
      active={tab}
      onChange={(id) => setTab(id as Tab)}
    >
      {tab === 'overview' && <Overview requests={requests} />}
      {tab === 'pets' && <PetsPanel />}
      {tab === 'inventory' && <InventoryPanel />}
      {tab === 'orders' && <OrdersPanel />}
      {tab === 'adoptions' && (
        <AdoptionsPanel requests={requests} updateStatus={updateStatus} />
      )}
      {tab === 'schedule' && <SchedulePanel />}
      {tab === 'team' && <TeamPanel />}
    </AdminShell>
  );
}

function Overview({ requests }: { requests: AdoptionRequest[] }) {
  const pending = requests.filter((r) => r.status === 'Pending' || r.status === 'Under Review').length;
  const lowStock = products.filter((p) => p.stock <= 25).length;
  const todaysOrders = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Pending adoptions"
          value={String(pending)}
          icon={Heart}
          color="bg-rose-50 text-rose-600"
        />
        <StatCard
          label="Open orders"
          value={String(todaysOrders)}
          icon={Package}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Low-stock SKUs"
          value={String(lowStock)}
          hint="Restock!"
          icon={AlertTriangle}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          label="Pets in store"
          value={String(pets.length)}
          icon={PawPrint}
          color="bg-emerald-50 text-emerald-600"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <PanelCard title="Adoption queue">
          <ul className="space-y-2">
            {requests
              .filter((r) => r.status === 'Pending' || r.status === 'Under Review')
              .slice(0, 3)
              .map((r) => (
                <li key={r.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <img src={r.petImage} alt={r.petName} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-900">
                      {r.applicant} → {r.petName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {r.city} · submitted {r.submittedOn}
                    </p>
                  </div>
                  <Badge color={r.status === 'Pending' ? 'orange' : 'blue'}>{r.status}</Badge>
                </li>
              ))}
          </ul>
        </PanelCard>

        <PanelCard title="Low-stock alerts">
          <ul className="space-y-2">
            {products
              .filter((p) => p.stock <= 25)
              .slice(0, 5)
              .map((p) => (
                <li key={p.id} className="flex items-center gap-3 p-3 bg-amber-50/40 rounded-xl">
                  <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-gray-900 truncate">{p.name}</p>
                    <p className="text-xs text-gray-600">{p.brand}</p>
                  </div>
                  <Badge color="red">Only {p.stock} left</Badge>
                </li>
              ))}
          </ul>
        </PanelCard>
      </div>
    </div>
  );
}

function PetsPanel() {
  return (
    <PanelCard
      title="Pet listings"
      right={
        <Button size="sm">
          <PawPrint className="w-4 h-4" /> Add pet
        </Button>
      }
    >
      <table className="w-full text-sm">
        <thead className="text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
          <tr>
            <th className="text-left py-2.5 font-semibold">Pet</th>
            <th className="text-left py-2.5 font-semibold">Breed</th>
            <th className="text-left py-2.5 font-semibold">Price</th>
            <th className="text-left py-2.5 font-semibold">Status</th>
            <th className="text-right py-2.5 font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {pets.map((p) => (
            <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50">
              <td className="py-3">
                <div className="flex items-center gap-3">
                  <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                  <span className="font-semibold text-gray-900">{p.name}</span>
                </div>
              </td>
              <td className="py-3 text-gray-600">
                {p.breed} · {p.age}
              </td>
              <td className="py-3 font-semibold">{p.forAdoption ? 'Adoption' : formatINR(p.price)}</td>
              <td className="py-3">
                <Badge color={p.available ? 'emerald' : 'gray'}>{p.available ? 'Available' : 'Sold'}</Badge>
              </td>
              <td className="py-3 text-right">
                <Button size="sm" variant="ghost">
                  Edit
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelCard>
  );
}

function InventoryPanel() {
  return (
    <PanelCard title="Inventory">
      <table className="w-full text-sm">
        <thead className="text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
          <tr>
            <th className="text-left py-2.5 font-semibold">SKU</th>
            <th className="text-left py-2.5 font-semibold">Category</th>
            <th className="text-left py-2.5 font-semibold">Brand</th>
            <th className="text-right py-2.5 font-semibold">Stock</th>
            <th className="text-right py-2.5 font-semibold">Price</th>
            <th className="text-right py-2.5 font-semibold">Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const low = p.stock <= 25;
            return (
              <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                <td className="py-3 font-semibold text-gray-900">{p.name}</td>
                <td className="py-3 text-gray-600">{p.category}</td>
                <td className="py-3 text-gray-600">{p.brand}</td>
                <td className="py-3 text-right">
                  <span
                    className={cn(
                      'inline-flex items-center justify-end gap-1 font-mono font-semibold',
                      low ? 'text-red-600' : 'text-gray-700',
                    )}
                  >
                    {low && <AlertTriangle className="w-3.5 h-3.5" />}
                    {p.stock}
                  </span>
                </td>
                <td className="py-3 text-right font-semibold">{formatINR(p.price)}</td>
                <td className="py-3 text-right">
                  <Button size="sm" variant={low ? 'primary' : 'outline'}>
                    Restock
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </PanelCard>
  );
}

function OrdersPanel() {
  return (
    <PanelCard title="Fulfillment queue">
      <ul className="space-y-2">
        {orders.map((o) => (
          <li
            key={o.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
          >
            <div>
              <p className="font-semibold text-gray-900">{o.id}</p>
              <p className="text-xs text-gray-500">
                {o.date} · {o.items.length} items · {formatINR(o.total)}
              </p>
            </div>
            <div className="flex items-center gap-2">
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
              <Button size="sm" variant="ghost">
                <Eye className="w-4 h-4" />
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function AdoptionsPanel({
  requests,
  updateStatus,
}: {
  requests: AdoptionRequest[];
  updateStatus: (id: string, status: AdoptionRequest['status']) => void;
}) {
  return (
    <PanelCard title="Adoption requests">
      <ul className="space-y-3">
        {requests.map((r) => {
          const closed = r.status === 'Approved' || r.status === 'Rejected';
          return (
            <li
              key={r.id}
              className={cn(
                'flex flex-col sm:flex-row gap-4 p-4 rounded-2xl border transition-colors',
                closed
                  ? 'bg-gray-50 border-gray-100'
                  : 'bg-white border-rose-100 ring-1 ring-rose-50',
              )}
            >
              <img
                src={r.petImage}
                alt={r.petName}
                className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <p className="font-semibold text-gray-900">
                    {r.applicant} → {r.petName}
                  </p>
                  <Badge
                    color={
                      r.status === 'Approved'
                        ? 'emerald'
                        : r.status === 'Rejected'
                          ? 'red'
                          : r.status === 'Under Review'
                            ? 'blue'
                            : 'orange'
                    }
                  >
                    {r.status}
                  </Badge>
                </div>
                <p className="text-xs text-gray-500">
                  {r.id} · {r.city} · submitted {r.submittedOn}
                </p>
                {r.notes && (
                  <p className="text-sm text-gray-700 mt-2 italic">
                    "{r.notes}"
                  </p>
                )}
              </div>
              {!closed && (
                <div className="flex flex-col sm:flex-row gap-2 self-start sm:self-center">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(r.id, 'Under Review')}
                  >
                    <Eye className="w-4 h-4" /> Review
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => updateStatus(r.id, 'Approved')}
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => updateStatus(r.id, 'Rejected')}
                  >
                    <XCircle className="w-4 h-4" /> Reject
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </PanelCard>
  );
}

function SchedulePanel() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <PanelCard title="Grooming services">
        <ul className="space-y-2">
          {groomingServices.map((s) => (
            <li
              key={s.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
            >
              <div>
                <p className="font-semibold text-sm text-gray-900">{s.name}</p>
                <p className="text-xs text-gray-500">
                  {s.duration} · {formatINR(s.price)}
                </p>
              </div>
              <Button size="sm" variant="ghost">
                Edit
              </Button>
            </li>
          ))}
        </ul>
      </PanelCard>
      <PanelCard title="Veterinarians on duty today">
        <ul className="space-y-2">
          {vets.map((v) => (
            <li
              key={v.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
            >
              <div className="flex items-center gap-3">
                <img src={v.image} alt={v.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm text-gray-900">{v.name}</p>
                  <p className="text-xs text-gray-500">
                    {v.availableSlots.length} slots today
                  </p>
                </div>
              </div>
              <Badge color="emerald">On duty</Badge>
            </li>
          ))}
        </ul>
      </PanelCard>
    </div>
  );
}

function TeamPanel() {
  return (
    <PanelCard
      title="Team roster"
      right={
        <Button size="sm">
          <UsersIcon className="w-4 h-4" /> Add employee
        </Button>
      }
    >
      <table className="w-full text-sm">
        <thead className="text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
          <tr>
            <th className="text-left py-2.5 font-semibold">Name</th>
            <th className="text-left py-2.5 font-semibold">Role</th>
            <th className="text-left py-2.5 font-semibold">Shift</th>
            <th className="text-left py-2.5 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {team.map((m) => (
            <tr key={m.id} className="border-b border-gray-50">
              <td className="py-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold text-xs">
                    {m.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">{m.name}</p>
                    <p className="text-xs text-gray-500">{m.email}</p>
                  </div>
                </div>
              </td>
              <td className="py-3 text-gray-600">{m.role}</td>
              <td className="py-3 text-gray-600">{m.shift}</td>
              <td className="py-3">
                <Badge color={m.active ? 'emerald' : 'gray'}>
                  {m.active ? 'Active' : 'On leave'}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelCard>
  );
}
