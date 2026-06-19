import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { products as fallbackProducts } from './products';
import type { Product, ProductCategory } from '@/types';

interface State {
  data: Product[];
  loading: boolean;
  error: string | null;
  /** True when the fallback mock data is being shown because Supabase failed or returned nothing. */
  usingFallback: boolean;
}

/**
 * Fetches products from Supabase. Falls back to the bundled mock data if the
 * query errors or returns nothing, so the page never shows a blank state during
 * the migration window.
 */
export function useProducts(): State {
  const [state, setState] = useState<State>({
    data: [],
    loading: true,
    error: null,
    usingFallback: false,
  });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, category, brand, price, image, description, stock, rating')
        .order('id', { ascending: true });

      if (cancelled) return;

      if (error || !data || data.length === 0) {
        setState({
          data: fallbackProducts,
          loading: false,
          error: error?.message ?? null,
          usingFallback: true,
        });
        return;
      }

      setState({
        data: data.map((row) => ({
          ...row,
          category: row.category as ProductCategory,
        })) as Product[],
        loading: false,
        error: null,
        usingFallback: false,
      });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
