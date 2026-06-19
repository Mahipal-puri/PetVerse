import { useMemo, useState } from 'react';
import { Search, Stethoscope } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { VetCard } from '@/components/VetCard';
import { EmptyState } from '@/components/EmptyState';
import { BlurFadeIn } from '@/components/ui/BlurFadeIn';
import { vets } from '@/data/vets';
import { cn } from '@/lib/utils';

const specialtyFilters = [
  'All',
  'General Care',
  'Surgery',
  'Dermatology',
  'Avian & Exotic',
] as const;

type SpecialtyFilter = (typeof specialtyFilters)[number];

function matchesSpecialty(vetSpecialty: string, filter: SpecialtyFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'General Care') return /general/i.test(vetSpecialty);
  if (filter === 'Surgery') return /surger/i.test(vetSpecialty);
  if (filter === 'Dermatology') return /dermat|nutrit/i.test(vetSpecialty);
  if (filter === 'Avian & Exotic') return /avian|exotic/i.test(vetSpecialty);
  return true;
}

export function VetAppointments() {
  const [filter, setFilter] = useState<SpecialtyFilter>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vets.filter(
      (v) =>
        matchesSpecialty(v.specialty, filter) &&
        (!q ||
          v.name.toLowerCase().includes(q) ||
          v.specialty.toLowerCase().includes(q) ||
          v.specialties.some((s) => s.toLowerCase().includes(q))),
    );
  }, [filter, query]);

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-50 via-brand-50 to-amber-50">
        <div className="container-pad py-14 text-center">
          <Stethoscope className="w-12 h-12 text-brand-600 mx-auto mb-3" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3">
            Veterinary Appointments
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse certified vets, view detailed profiles, and book your slot in seconds.
          </p>
        </div>
      </section>

      <section className="container-pad py-10">
        <BlurFadeIn>
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, specialty…"
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {specialtyFilters.map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors',
                    filter === s
                      ? 'bg-brand-500 text-white border-brand-500'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </BlurFadeIn>

        {filtered.length === 0 ? (
          <EmptyState
            title="No veterinarians match those filters"
            description="Try clearing the filter or searching a different term."
          />
        ) : (
          <>
            <Badge color="gray" className="mb-4">
              {filtered.length} vets found
            </Badge>
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5">
              {filtered.map((v, i) => (
                <BlurFadeIn key={v.id} delay={i * 0.08}>
                  <VetCard vet={v} />
                </BlurFadeIn>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
