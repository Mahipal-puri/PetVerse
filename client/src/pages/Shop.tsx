import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Loader2, Database } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { ProductCard } from '@/components/ProductCard';
import { EmptyState } from '@/components/EmptyState';
import { BlurFadeIn } from '@/components/ui/BlurFadeIn';
import { useProducts } from '@/data/useProducts';
import type { ProductCategory } from '@/types';
import { cn } from '@/lib/utils';

const categoryOptions: Array<ProductCategory | 'All'> = [
  'All',
  'Food',
  'Toys',
  'Accessories',
  'Medicines',
  'Grooming',
];

export function Shop() {
  const { data: products, loading, usingFallback } = useProducts();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState(5000);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        p.price <= maxPrice &&
        (!q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)),
    );
  }, [query, category, maxPrice, products]);

  return (
    <div className="container-pad py-10">
      <BlurFadeIn>
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">Pet Shop</h1>
          <p className="text-gray-600 flex items-center gap-2 flex-wrap">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-brand-500" />
                Loading products…
              </>
            ) : (
              <>
                {products.length} curated products for food, fun, health and grooming.
                {usingFallback && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 ring-1 ring-amber-200 px-2 py-0.5 rounded-full">
                    <Database className="w-3 h-3" /> demo data
                  </span>
                )}
              </>
            )}
          </p>
        </div>
      </BlurFadeIn>

      <div className="grid lg:grid-cols-[260px_1fr] gap-8">
        <BlurFadeIn delay={0.1}>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-5 mb-4">
              <div className="flex items-center gap-2 mb-4 text-gray-900 font-semibold">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </div>

              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Category
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {categoryOptions.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors',
                      category === c
                        ? 'bg-brand-500 text-white border-brand-500'
                        : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50',
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Max Price: ₹{maxPrice.toLocaleString()}
              </p>
              <input
                type="range"
                min={200}
                max={5000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-brand-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>₹200</span>
                <span>₹5,000</span>
              </div>
            </div>
          </aside>
        </BlurFadeIn>

        <div>
          <BlurFadeIn delay={0.15}>
            <div className="relative mb-5">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by product or brand…"
                className="pl-10"
              />
            </div>
          </BlurFadeIn>

          {filtered.length === 0 ? (
            <EmptyState
              title="No products match those filters"
              description="Try widening the price range or clearing the category."
            />
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <Badge color="gray">{filtered.length} results</Badge>
              </div>
              <motion.div
                layout
                className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((p, i) => (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{
                        duration: 0.4,
                        delay: i * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <ProductCard product={p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
