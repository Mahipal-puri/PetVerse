import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Package,
  CheckCircle2,
  Truck,
  Home as HomeIcon,
  X,
  Receipt,
  MapPin,
  CreditCard,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/EmptyState';
import { orders as seedOrders } from '@/data/orders';
import type { OrderStatus, Order } from '@/types';
import { formatINR, cn } from '@/lib/utils';

const pipeline: OrderStatus[] = [
  'Placed',
  'Confirmed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

const stageIcon: Record<OrderStatus, LucideIcon> = {
  Placed: Receipt,
  Confirmed: CheckCircle2,
  Shipped: Package,
  'Out for Delivery': Truck,
  Delivered: HomeIcon,
  Cancelled: X,
};

export function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | undefined>(
    seedOrders.find((o) => o.id === id),
  );

  if (!order) {
    return (
      <div className="container-pad py-16">
        <EmptyState
          title="Order not found"
          description="The order may have been removed or doesn't exist."
          action={
            <Link to="/dashboard">
              <Button>Back to dashboard</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const currentIdx = pipeline.indexOf(order.status);
  const cancelled = order.status === 'Cancelled';
  const canCancel = !cancelled && currentIdx < pipeline.indexOf('Shipped');

  function cancel() {
    if (!order) return;
    setOrder({
      ...order,
      status: 'Cancelled',
      trackingHistory: [
        ...order.trackingHistory,
        {
          status: 'Cancelled',
          at: new Date().toLocaleString('en-IN'),
          note: 'Cancelled by customer',
        },
      ],
    });
  }

  return (
    <div className="container-pad py-10">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand-600 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to dashboard
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{order.id}</h1>
          <p className="text-gray-600 mt-1">
            Placed on {order.date} · {order.items.length} items
          </p>
        </div>
        <Badge color={cancelled ? 'red' : order.status === 'Delivered' ? 'emerald' : 'orange'}>
          {order.status}
        </Badge>
      </div>

      {/* Timeline */}
      {!cancelled && (
        <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-8 mb-6">
          <h2 className="font-display font-semibold text-lg mb-6">Tracking</h2>

          {/* Horizontal pipeline (desktop) */}
          <div className="hidden md:block">
            <div className="relative flex justify-between">
              <div className="absolute top-5 left-5 right-5 h-1 bg-gray-100 rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${(currentIdx / (pipeline.length - 1)) * 100}%`,
                  }}
                />
              </div>
              {pipeline.map((stage, i) => {
                const Icon = stageIcon[stage];
                const reached = i <= currentIdx;
                const isCurrent = i === currentIdx;
                return (
                  <div
                    key={stage}
                    className="relative z-10 flex flex-col items-center w-1/5"
                  >
                    <div
                      className={cn(
                        'w-11 h-11 rounded-full grid place-items-center mb-2 ring-4 transition-all',
                        reached
                          ? 'bg-emerald-500 text-white ring-emerald-50'
                          : 'bg-white text-gray-400 ring-white border-2 border-gray-200',
                        isCurrent && 'scale-110 animate-pulse',
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <p
                      className={cn(
                        'text-xs font-semibold text-center',
                        reached ? 'text-gray-900' : 'text-gray-400',
                      )}
                    >
                      {stage}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Vertical timeline (mobile + history) */}
          <ul className="md:mt-8 space-y-4">
            {order.trackingHistory.map((h, i) => {
              const Icon = stageIcon[h.status];
              return (
                <li key={i} className="flex gap-4">
                  <span className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 grid place-items-center flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm">{h.status}</p>
                    <p className="text-xs text-gray-500">{h.at}</p>
                    {h.note && <p className="text-sm text-gray-700 mt-1">{h.note}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {cancelled && (
        <div className="bg-red-50 border border-red-100 rounded-2xl p-5 mb-6 text-sm text-red-700">
          This order was cancelled. Any payment will be refunded to the original payment method
          within 5-7 business days.
        </div>
      )}

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6">
            <h2 className="font-display font-semibold text-lg mb-4">Items</h2>
            <ul className="space-y-3">
              {order.items.map((it) => (
                <li
                  key={it.productId}
                  className="flex gap-4 p-3 bg-gray-50 rounded-xl"
                >
                  <img
                    src={it.image}
                    alt={it.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{it.name}</p>
                    <p className="text-sm text-gray-500">
                      Qty {it.qty} · {formatINR(it.price)} each
                    </p>
                  </div>
                  <p className="font-bold text-gray-900 self-center">
                    {formatINR(it.price * it.qty)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6">
            <h2 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-600" /> Delivery address
            </h2>
            <p className="text-sm leading-relaxed">
              <span className="font-semibold">{order.address.name}</span>
              <br />
              {order.address.street}
              <br />
              {order.address.city} - {order.address.pin}
              <br />
              {order.address.phone}
            </p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6">
            <h2 className="font-display font-semibold text-lg mb-4">Summary</h2>
            <dl className="space-y-2 text-sm">
              <Row label="Subtotal" value={formatINR(order.subtotal)} />
              <Row
                label="Shipping"
                value={order.shipping === 0 ? 'Free' : formatINR(order.shipping)}
              />
              <Row label="GST" value={formatINR(order.tax)} />
              {order.discount > 0 && (
                <Row
                  label="Discount"
                  value={`- ${formatINR(order.discount)}`}
                  highlight="text-emerald-600"
                />
              )}
            </dl>
            <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between text-base font-bold">
              <span>Total</span>
              <span className="text-brand-600">{formatINR(order.total)}</span>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-600">
              <CreditCard className="w-4 h-4" />
              Paid via{' '}
              <span className="font-semibold capitalize text-gray-900">
                {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
              </span>
            </div>
          </div>

          {canCancel && (
            <Button variant="outline" className="w-full" onClick={cancel}>
              Cancel order
            </Button>
          )}
        </aside>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: string;
}) {
  return (
    <div className="flex justify-between">
      <dt className="text-gray-600">{label}</dt>
      <dd className={cn('font-semibold text-gray-900', highlight)}>{value}</dd>
    </div>
  );
}
