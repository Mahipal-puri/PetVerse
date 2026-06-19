import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/EmptyState';
import { useCart } from '@/store/cartStore';
import { formatINR } from '@/lib/utils';

export function Cart() {
  const { items, updateQty, removeItem, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-pad py-16">
        <EmptyState
          icon={<ShoppingBag className="w-8 h-8" />}
          title="Your cart is empty"
          description="Looks like you haven't added any products yet. Let's find something your pet will love."
          action={
            <div className="flex gap-2">
              <Link to="/shop">
                <Button>Continue shopping</Button>
              </Link>
              <Link to="/wishlist">
                <Button variant="outline">View wishlist</Button>
              </Link>
            </div>
          }
        />
      </div>
    );
  }

  const subtotal = total();
  const shipping = subtotal >= 999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.05);
  const grand = subtotal + shipping + tax;

  return (
    <div className="container-pad py-10">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">Your Cart</h1>
      <p className="text-gray-600 mb-8">{items.length} items in your cart</p>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <ul className="space-y-4">
          {items.map((it) => (
            <li
              key={it.productId}
              className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-soft"
            >
              <img
                src={it.image}
                alt={it.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover bg-gray-100 flex-shrink-0"
              />
              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900 leading-snug">{it.name}</h3>
                  <button
                    onClick={() => removeItem(it.productId)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-500 mb-3">{formatINR(it.price)} each</p>
                <div className="mt-auto flex items-center justify-between">
                  <div className="inline-flex items-center border border-gray-200 rounded-full">
                    <button
                      onClick={() => updateQty(it.productId, it.qty - 1)}
                      className="w-8 h-8 grid place-items-center hover:bg-gray-50 rounded-l-full"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold">{it.qty}</span>
                    <button
                      onClick={() => updateQty(it.productId, it.qty + 1)}
                      className="w-8 h-8 grid place-items-center hover:bg-gray-50 rounded-r-full"
                      aria-label="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-bold text-gray-900">{formatINR(it.price * it.qty)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6">
            <h2 className="font-display font-semibold text-lg mb-5">Order Summary</h2>
            <dl className="space-y-3 text-sm mb-5">
              <Row label="Subtotal" value={formatINR(subtotal)} />
              <Row label="Shipping" value={shipping === 0 ? 'Free' : formatINR(shipping)} />
              <Row label="GST (5%)" value={formatINR(tax)} />
            </dl>
            <div className="border-t border-gray-100 pt-4 flex items-center justify-between text-base font-bold mb-6">
              <span>Total</span>
              <span className="text-brand-600">{formatINR(grand)}</span>
            </div>
            <Link to="/checkout" className="block">
              <Button size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </Link>
            <Link
              to="/shop"
              className="block text-center text-sm text-gray-600 hover:text-brand-600 mt-3"
            >
              ← Continue shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-gray-600">{label}</dt>
      <dd className="font-semibold text-gray-900">{value}</dd>
    </div>
  );
}
