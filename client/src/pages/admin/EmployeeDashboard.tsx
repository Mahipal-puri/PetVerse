import { useState } from 'react';
import {
  Activity,
  ListTodo,
  Package,
  Box,
  MessageSquare,
  CheckCircle2,
  Clock,
  Flame,
  type LucideIcon,
} from 'lucide-react';
import { AdminShell, PanelCard, StatCard } from '@/components/layout/AdminShell';
import { RoleGuard } from '@/components/RoleGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { tasks as seedTasks } from '@/data/employees';
import { products } from '@/data/products';
import { orders } from '@/data/orders';
import type { EmployeeTask, EmployeeTaskStatus } from '@/types';
import { cn, formatINR } from '@/lib/utils';

type Tab = 'overview' | 'tasks' | 'orders' | 'stock' | 'support';

const tabs = [
  { id: 'overview' as const, label: 'Overview', icon: Activity },
  { id: 'tasks' as const, label: 'My Tasks', icon: ListTodo },
  { id: 'orders' as const, label: 'Order Queue', icon: Package },
  { id: 'stock' as const, label: 'Stock Updates', icon: Box },
  { id: 'support' as const, label: 'Customer Chats', icon: MessageSquare },
];

const taskIcons: Record<EmployeeTask['type'], LucideIcon> = {
  order: Package,
  stock: Box,
  customer: MessageSquare,
  pet: ListTodo,
};

const priorityColors: Record<EmployeeTask['priority'], 'red' | 'orange' | 'gray'> = {
  high: 'red',
  medium: 'orange',
  low: 'gray',
};

export function EmployeeDashboard() {
  return (
    <RoleGuard allow={['employee', 'store-manager', 'super-admin']}>
      <EmployeeInner />
    </RoleGuard>
  );
}

function EmployeeInner() {
  const [tab, setTab] = useState<Tab>('overview');
  const [tasks, setTasks] = useState<EmployeeTask[]>(seedTasks);

  function cycleStatus(id: string) {
    const order: EmployeeTaskStatus[] = ['todo', 'in-progress', 'done'];
    setTasks((arr) =>
      arr.map((t) => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      }),
    );
  }

  return (
    <AdminShell
      role="employee"
      title="My workspace"
      subtitle="Your tasks for the day — orders to pack, stock to update, customers to help."
      tabs={tabs}
      active={tab}
      onChange={(id) => setTab(id as Tab)}
    >
      {tab === 'overview' && <Overview tasks={tasks} cycle={cycleStatus} />}
      {tab === 'tasks' && <TasksPanel tasks={tasks} cycle={cycleStatus} />}
      {tab === 'orders' && <OrdersQueue />}
      {tab === 'stock' && <StockPanel />}
      {tab === 'support' && <SupportPanel />}
    </AdminShell>
  );
}

function Overview({ tasks, cycle }: { tasks: EmployeeTask[]; cycle: (id: string) => void }) {
  const todo = tasks.filter((t) => t.status === 'todo').length;
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
  const done = tasks.filter((t) => t.status === 'done').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Tasks to do" value={String(todo)} icon={ListTodo} color="bg-amber-50 text-amber-600" />
        <StatCard label="In progress" value={String(inProgress)} icon={Clock} color="bg-blue-50 text-blue-600" />
        <StatCard label="Completed today" value={String(done)} icon={CheckCircle2} color="bg-emerald-50 text-emerald-600" />
        <StatCard label="Orders to pack" value={String(orders.filter((o) => o.status === 'Confirmed' || o.status === 'Placed').length + 2)} icon={Package} color="bg-brand-50 text-brand-600" />
      </div>

      <PanelCard title="Today's priority tasks">
        <ul className="space-y-2">
          {tasks.filter((t) => t.status !== 'done').slice(0, 5).map((t) => (
            <TaskRow key={t.id} task={t} cycle={cycle} />
          ))}
        </ul>
      </PanelCard>
    </div>
  );
}

function TasksPanel({ tasks, cycle }: { tasks: EmployeeTask[]; cycle: (id: string) => void }) {
  const groups = [
    { key: 'todo' as const, label: 'To do' },
    { key: 'in-progress' as const, label: 'In progress' },
    { key: 'done' as const, label: 'Done' },
  ];
  return (
    <div className="grid lg:grid-cols-3 gap-4">
      {groups.map((g) => {
        const items = tasks.filter((t) => t.status === g.key);
        return (
          <div key={g.key} className="bg-white rounded-2xl border border-gray-100 shadow-soft p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-semibold text-sm">{g.label}</h3>
              <Badge color="gray">{items.length}</Badge>
            </div>
            <ul className="space-y-2">
              {items.length === 0 ? (
                <li className="text-xs text-gray-400 py-3 text-center">No tasks</li>
              ) : (
                items.map((t) => <TaskRow key={t.id} task={t} cycle={cycle} compact />)
              )}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

function TaskRow({
  task,
  cycle,
  compact,
}: {
  task: EmployeeTask;
  cycle: (id: string) => void;
  compact?: boolean;
}) {
  const Icon = taskIcons[task.type];
  return (
    <li
      className={cn(
        'flex items-start gap-3 p-3 rounded-xl border transition-colors',
        task.status === 'done'
          ? 'bg-gray-50 border-gray-100 opacity-60'
          : 'bg-white border-gray-100 hover:border-brand-200',
      )}
    >
      <button
        onClick={() => cycle(task.id)}
        className={cn(
          'mt-0.5 w-5 h-5 rounded-md grid place-items-center transition-colors flex-shrink-0',
          task.status === 'done'
            ? 'bg-emerald-500 text-white'
            : task.status === 'in-progress'
              ? 'bg-blue-500 text-white'
              : 'border-2 border-gray-300 hover:border-brand-500',
        )}
        aria-label="Cycle status"
      >
        {task.status === 'done' && <CheckCircle2 className="w-3.5 h-3.5" />}
        {task.status === 'in-progress' && <Clock className="w-3 h-3" />}
      </button>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-0.5">
          <p
            className={cn(
              'font-semibold text-sm',
              task.status === 'done' && 'line-through text-gray-500',
            )}
          >
            {task.title}
          </p>
          {!compact && task.priority !== 'low' && (
            <Badge color={priorityColors[task.priority]}>
              {task.priority === 'high' && <Flame className="w-3 h-3" />}
              {task.priority}
            </Badge>
          )}
        </div>
        {task.detail && <p className="text-xs text-gray-500">{task.detail}</p>}
        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
          <Icon className="w-3 h-3" /> {task.due}
        </p>
      </div>
    </li>
  );
}

function OrdersQueue() {
  return (
    <PanelCard title="Orders to process">
      <ul className="space-y-2">
        {orders.map((o) => (
          <li
            key={o.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
          >
            <div>
              <p className="font-semibold text-gray-900">{o.id}</p>
              <p className="text-xs text-gray-500">
                {o.items.length} items · {o.address.name} · {o.address.city}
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
              <Button size="sm">
                {o.status === 'Delivered' ? 'View' : 'Pick & pack'}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function StockPanel() {
  return (
    <PanelCard title="Quick stock updates">
      <ul className="space-y-2">
        {products.slice(0, 8).map((p) => (
          <li key={p.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3 min-w-0">
              <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
              <div className="min-w-0">
                <p className="font-semibold text-sm truncate">{p.name}</p>
                <p className="text-xs text-gray-500">
                  {p.brand} · {formatINR(p.price)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <input
                type="number"
                defaultValue={p.stock}
                className="w-20 h-9 px-3 rounded-lg border border-gray-200 text-sm text-right font-mono"
              />
              <Button size="sm" variant="outline">
                Save
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function SupportPanel() {
  const chats = [
    {
      id: 'c1',
      from: 'Karan P.',
      preview: 'My cat\'s food keeps making her itchy — any recommendations?',
      time: '5 min ago',
      unread: true,
    },
    {
      id: 'c2',
      from: 'Anita R.',
      preview: 'When will my order ORD-2026-1042 arrive?',
      time: '20 min ago',
      unread: true,
    },
    {
      id: 'c3',
      from: 'Deepak M.',
      preview: 'Is the spa package available this weekend?',
      time: '1 h ago',
      unread: false,
    },
  ];
  return (
    <PanelCard title="Customer chats">
      <ul className="divide-y divide-gray-100">
        {chats.map((c) => (
          <li key={c.id} className="flex items-start gap-3 py-3">
            <span className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold text-sm flex-shrink-0">
              {c.from.charAt(0)}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <p
                  className={cn(
                    'text-sm',
                    c.unread ? 'font-bold text-gray-900' : 'font-medium text-gray-700',
                  )}
                >
                  {c.from}
                </p>
                <span className="text-xs text-gray-400">{c.time}</span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-1">{c.preview}</p>
            </div>
            {c.unread && <span className="w-2 h-2 rounded-full bg-brand-500 mt-2 flex-shrink-0" />}
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}
