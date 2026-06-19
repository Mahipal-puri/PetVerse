import { useMemo, useState } from 'react';
import { PetCard } from '@/components/PetCard';
import { EmptyState } from '@/components/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { pets } from '@/data/pets';
import type { PetSpecies } from '@/types';
import { cn } from '@/lib/utils';

const speciesFilter: Array<PetSpecies | 'All'> = [
  'All',
  'Dog',
  'Cat',
  'Bird',
  'Fish',
  'Small Pet',
];

export function PetListings() {
  const [species, setSpecies] = useState<PetSpecies | 'All'>('All');
  const [vaccinatedOnly, setVaccinatedOnly] = useState(false);

  const list = useMemo(
    () =>
      pets
        .filter((p) => !p.forAdoption)
        .filter((p) => (species === 'All' ? true : p.species === species))
        .filter((p) => (vaccinatedOnly ? p.vaccinated : true)),
    [species, vaccinatedOnly],
  );

  return (
    <div className="container-pad py-10">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
          Pets looking for a home
        </h1>
        <p className="text-gray-600">
          Healthy, happy animals ready to meet you. All vaccinations and health checks documented.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        {speciesFilter.map((s) => (
          <button
            key={s}
            onClick={() => setSpecies(s)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium border transition-colors',
              species === s
                ? 'bg-brand-500 text-white border-brand-500'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50',
            )}
          >
            {s}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={vaccinatedOnly}
            onChange={(e) => setVaccinatedOnly(e.target.checked)}
            className="w-4 h-4 accent-brand-500"
          />
          Vaccinated only
        </label>
      </div>

      {list.length === 0 ? (
        <EmptyState
          title="No pets in this category right now"
          description="Try another species or check back soon — we add new arrivals every week."
        />
      ) : (
        <>
          <Badge color="gray" className="mb-4">
            {list.length} pets available
          </Badge>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {list.map((p) => (
              <PetCard key={p.id} pet={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
