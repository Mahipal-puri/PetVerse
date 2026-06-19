import { Heart } from 'lucide-react';
import { useWishlist } from '@/store/wishlistStore';
import { cn } from '@/lib/utils';

interface WishlistButtonProps {
  id: string;
  className?: string;
  /** stop the parent Link's navigation */
  stopPropagation?: boolean;
}

export function WishlistButton({ id, className, stopPropagation = true }: WishlistButtonProps) {
  const has = useWishlist((s) => s.ids.includes(id));
  const toggle = useWishlist((s) => s.toggle);

  return (
    <button
      type="button"
      onClick={(e) => {
        if (stopPropagation) {
          e.preventDefault();
          e.stopPropagation();
        }
        toggle(id);
      }}
      aria-label={has ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={has}
      className={cn(
        'grid place-items-center w-9 h-9 rounded-full bg-white/95 backdrop-blur shadow-soft border border-white/40 transition-all',
        'hover:scale-110 active:scale-95',
        className,
      )}
    >
      <Heart
        className={cn(
          'w-4 h-4 transition-colors',
          has ? 'fill-red-500 text-red-500' : 'text-gray-600',
        )}
      />
    </button>
  );
}
