import { ShoppingCart, Star, Flame } from 'lucide-react';
import type { Product } from '@/types';
import { Button } from '@/components/ui/Button';
import { WishlistButton } from '@/components/WishlistButton';
import { useCart } from '@/store/cartStore';
import { formatINR } from '@/lib/utils';

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem);
  const lowStock = product.stock <= 25;

  return (
    <div className="group relative bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden hover:shadow-soft-lg transition-shadow flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {lowStock && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500 text-white text-[11px] font-bold shadow-sm">
            <Flame className="w-3 h-3" /> Only {product.stock} left
          </span>
        )}
        <WishlistButton id={product.id} className="absolute top-3 right-3" />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-xs uppercase tracking-wide text-brand-600 font-semibold mb-1">
          {product.brand}
        </p>
        <h3 className="font-medium text-gray-900 leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-3 text-amber-500">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span className="text-xs text-gray-600 font-medium">
            {product.rating} · {product.stock} in stock
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="font-bold text-gray-900">{formatINR(product.price)}</span>
          <Button
            size="sm"
            onClick={() => addItem(product)}
            className="!h-9 !px-3"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
