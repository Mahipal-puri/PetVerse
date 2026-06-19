import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  CreditCard,
  Wallet,
  Banknote,
  Tag,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label } from '@/components/ui/Input';
import { useCart } from '@/store/cartStore';
import { coupons } from '@/data/coupons';
import type { Coupon } from '@/types';
import { formatINR, cn } from '@/lib/utils';

type Method = 'stripe' | 'razorpay' | 'cod';

function calculateDiscount(subtotal: number, coupon: Coupon | null): number {
  if (!coupon) return 0;
  if (coupon.minOrder && subtotal < coupon.minOrder) return 0;
  if (coupon.kind === 'percent') return Math.round((subtotal * coupon.value) / 100);
  return coupon.value;
}

export function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState<Method>('razorpay');
  const [done, setDone] = useState(false);

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [coupon, setCoupon] = useState<Coupon | null>(null);

  if (items.length === 0 && !done) {
    return (
      <div className="container-pad py-16 text-center">
        <p className="text-gray-600 mb-4">Your cart is empty.</p>
        <Link to="/shop">
          <Button>Shop products</Button>
        </Link>
      </div>
    );
  }

  const subtotal = total();
  const shipping = subtotal >= 999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.05);
  const discount = calculateDiscount(subtotal, coupon);
  const grand = Math.max(0, subtotal + shipping + tax - discount);

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    const found = coupons.find((c) => c.code === code);
    if (!found) {
      setCouponMsg({ ok: false, text: 'That code is not valid.' });
      return;
    }
    if (found.minOrder && subtotal < found.minOrder) {
      setCouponMsg({
        ok: false,
        text: `Order minimum of ${formatINR(found.minOrder)} required for this code.`,
      });
      return;
    }
    setCoupon(found);
    setCouponMsg({ ok: true, text: `Applied: ${found.label}` });
    setCouponInput('');
  }

  function removeCoupon() {
    setCoupon(null);
    setCouponMsg(null);
  }

  if (done) {
    return (
      <div className="container-pad py-16">
        <div className="max-w-md mx-auto bg-white rounded-3xl shadow-soft border border-gray-100 p-10 text-center">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Order placed!</h1>
          <p className="text-gray-600 mb-6">
            Thank you. Your order is confirmed and on its way. We've sent the receipt to your
            email.
          </p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => navigate('/dashboard')}>View orders</Button>
            <Link to="/shop">
              <Button variant="outline">Keep shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-pad py-10">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8">Checkout</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          clear();
          setDone(true);
        }}
        className="grid lg:grid-cols-[1fr_360px] gap-8"
      >
        <div className="space-y-6">
          <Section title="Shipping Address">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullname">Full Name</Label>
                <Input id="fullname" required placeholder="Your full name" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" required placeholder="+91 …" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">Street Address</Label>
                <Input id="address" required placeholder="Door no, street, area" />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" required placeholder="Bengaluru" />
              </div>
              <div>
                <Label htmlFor="pin">PIN Code</Label>
                <Input id="pin" required placeholder="560001" />
              </div>
            </div>
          </Section>

          <Section title="Have a coupon?">
            {coupon ? (
              <div className="flex items-center justify-between gap-4 p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-600 grid place-items-center">
                    <Tag className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-emerald-700">{coupon.code}</p>
                    <p className="text-xs text-emerald-600">{coupon.label}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="grid place-items-center w-8 h-8 rounded-full hover:bg-emerald-100 text-emerald-700"
                  aria-label="Remove coupon"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <Input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code (e.g. PETLOVE10)"
                    className="uppercase"
                  />
                  <Button type="button" variant="outline" onClick={applyCoupon}>
                    Apply
                  </Button>
                </div>
                {couponMsg && (
                  <p
                    className={cn(
                      'text-xs mt-2',
                      couponMsg.ok ? 'text-emerald-600' : 'text-red-600',
                    )}
                  >
                    {couponMsg.text}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  {coupons.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setCouponInput(c.code);
                        setTimeout(applyCoupon, 0);
                      }}
                      className="text-xs px-2.5 py-1 rounded-full bg-gray-50 hover:bg-brand-50 hover:text-brand-700 border border-dashed border-gray-300 hover:border-brand-300 transition-colors"
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </>
            )}
          </Section>

          <Section title="Payment Method">
            <div className="grid sm:grid-cols-3 gap-3">
              <PaymentOption
                method="razorpay"
                current={method}
                setMethod={setMethod}
                icon={<Wallet className="w-5 h-5" />}
                label="Razorpay"
                sub="UPI / Cards"
              />
              <PaymentOption
                method="stripe"
                current={method}
                setMethod={setMethod}
                icon={<CreditCard className="w-5 h-5" />}
                label="Stripe"
                sub="International cards"
              />
              <PaymentOption
                method="cod"
                current={method}
                setMethod={setMethod}
                icon={<Banknote className="w-5 h-5" />}
                label="Cash on Delivery"
                sub="Pay at doorstep"
              />
            </div>
          </Section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6">
            <h2 className="font-display font-semibold text-lg mb-5">Order Summary</h2>
            <ul className="space-y-3 mb-5 max-h-60 overflow-auto">
              {items.map((it) => (
                <li key={it.productId} className="flex gap-3 text-sm">
                  <img
                    src={it.image}
                    alt={it.name}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{it.name}</p>
                    <p className="text-xs text-gray-500">Qty {it.qty}</p>
                  </div>
                  <p className="font-semibold">{formatINR(it.price * it.qty)}</p>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 text-sm border-t border-gray-100 pt-4 mb-4">
              <div className="flex justify-between">
                <dt className="text-gray-600">Subtotal</dt>
                <dd>{formatINR(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">Shipping</dt>
                <dd>{shipping === 0 ? 'Free' : formatINR(shipping)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-600">GST</dt>
                <dd>{formatINR(tax)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <dt>Coupon ({coupon?.code})</dt>
                  <dd>- {formatINR(discount)}</dd>
                </div>
              )}
            </dl>
            <div className="flex items-center justify-between text-base font-bold mb-5">
              <span>Total</span>
              <span className="text-brand-600">{formatINR(grand)}</span>
            </div>
            <Button type="submit" size="lg" className="w-full">
              Pay {formatINR(grand)}
            </Button>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6">
      <h2 className="font-display font-semibold text-lg mb-5">{title}</h2>
      {children}
    </div>
  );
}

interface PaymentOptionProps {
  method: Method;
  current: Method;
  setMethod: (m: Method) => void;
  icon: React.ReactNode;
  label: string;
  sub: string;
}

function PaymentOption({ method, current, setMethod, icon, label, sub }: PaymentOptionProps) {
  const active = current === method;
  return (
    <button
      type="button"
      onClick={() => setMethod(method)}
      className={cn(
        'p-4 rounded-2xl border text-left transition-colors',
        active
          ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-200'
          : 'border-gray-200 hover:border-gray-300',
      )}
    >
      <div className={cn('mb-2', active ? 'text-brand-600' : 'text-gray-600')}>{icon}</div>
      <p className="font-semibold text-sm">{label}</p>
      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
    </button>
  );
}
