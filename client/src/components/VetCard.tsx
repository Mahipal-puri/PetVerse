import { Link } from 'react-router-dom';
import { Star, Calendar, ArrowRight } from 'lucide-react';
import type { Veterinarian } from '@/types';
import { Button } from '@/components/ui/Button';

export function VetCard({ vet }: { vet: Veterinarian }) {
  return (
    <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6 hover:shadow-soft-lg transition-shadow flex flex-col">
      <Link
        to={`/vet/${vet.id}`}
        className="flex items-start gap-4 mb-5 group"
      >
        <img
          src={vet.image}
          alt={vet.name}
          className="w-16 h-16 rounded-2xl object-cover bg-gray-100 flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-lg text-gray-900 leading-tight group-hover:text-brand-600 transition-colors">
            {vet.name}
          </h3>
          <p className="text-sm text-gray-600 mt-0.5">{vet.specialty}</p>
          <div className="flex items-center gap-3 text-xs text-gray-500 mt-2">
            <span className="flex items-center gap-1 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-gray-700 font-medium">{vet.rating}</span>
            </span>
            <span>·</span>
            <span>{vet.experience}</span>
            <span>·</span>
            <span>{vet.reviewsCount} reviews</span>
          </div>
        </div>
      </Link>

      <div className="mt-auto">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" /> Available today
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {vet.availableSlots.map((slot) => (
            <Link
              key={slot}
              to={`/vet/${vet.id}?slot=${encodeURIComponent(slot)}#book`}
              className="px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-brand-50 hover:text-brand-700 border border-gray-200 hover:border-brand-200 text-sm font-medium transition-colors"
            >
              {slot}
            </Link>
          ))}
        </div>
        <Link to={`/vet/${vet.id}`}>
          <Button variant="outline" className="w-full">
            View Full Schedule <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
