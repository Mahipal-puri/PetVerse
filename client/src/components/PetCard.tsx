import { Link } from 'react-router-dom';
import { ShieldCheck, Heart } from 'lucide-react';
import type { Pet } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { WishlistButton } from '@/components/WishlistButton';
import { formatINR } from '@/lib/utils';

export function PetCard({ pet }: { pet: Pet }) {
  return (
    <Link
      to={`/pets/${pet.id}`}
      className="group relative bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden hover:shadow-soft-lg transition-all hover:-translate-y-1 block"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={pet.image}
          alt={pet.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {pet.forAdoption && (
            <Badge color="emerald">
              <Heart className="w-3 h-3" /> Adoption
            </Badge>
          )}
          {pet.vaccinated && (
            <Badge color="blue">
              <ShieldCheck className="w-3 h-3" /> Vaccinated
            </Badge>
          )}
        </div>
        <WishlistButton id={pet.id} className="absolute top-3 right-3" />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display font-semibold text-lg text-gray-900">{pet.name}</h3>
          <Badge color="gray">{pet.species}</Badge>
        </div>
        <p className="text-sm text-gray-500 mb-3">
          {pet.breed} · {pet.age}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-brand-600 font-bold">
            {pet.forAdoption ? 'Adopt me' : formatINR(pet.price)}
          </span>
          <span className="text-sm font-medium text-gray-600 group-hover:text-brand-600 transition-colors">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
