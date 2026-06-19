import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { PetCard } from '@/components/PetCard';
import { ProductCard } from '@/components/ProductCard';
import { EmptyState } from '@/components/EmptyState';
import { useWishlist } from '@/store/wishlistStore';
import { pets } from '@/data/pets';
import { products } from '@/data/products';

export function Wishlist() {
  const ids = useWishlist((s) => s.ids);
  const clear = useWishlist((s) => s.clear);

  const wishedPets = pets.filter((p) => ids.includes(p.id));
  const wishedProducts = products.filter((p) => ids.includes(p.id));

  if (ids.length === 0) {
    return (
      <div className="container-pad py-16">
        <EmptyState
          icon={<Heart className="w-8 h-8" />}
          title="Your wishlist is empty"
          description="Tap the heart on any pet or product to save it here for later."
          action={
            <Link to="/shop">
              <Button>Browse shop</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-pad py-10">
      <div className="flex items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-1">
            Your Wishlist
          </h1>
          <p className="text-gray-600">{ids.length} saved items</p>
        </div>
        <Button variant="ghost" onClick={clear}>
          Clear all
        </Button>
      </div>

      {wishedPets.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pets ({wishedPets.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishedPets.map((p) => (
              <PetCard key={p.id} pet={p} />
            ))}
          </div>
        </section>
      )}

      {wishedProducts.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Products ({wishedProducts.length})
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {wishedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
