import { Droplets, Scissors, Sparkles, Flower2, Clock } from 'lucide-react';
import type { GroomingService } from '@/types';
import { Button } from '@/components/ui/Button';
import { formatINR } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  droplets: Droplets,
  scissors: Scissors,
  sparkles: Sparkles,
  flower: Flower2,
};

interface ServiceCardProps {
  service: GroomingService;
  onBook?: (service: GroomingService) => void;
}

export function ServiceCard({ service, onBook }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Sparkles;
  return (
    <div className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6 hover:shadow-soft-lg transition-shadow">
      <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 grid place-items-center mb-4">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-display font-semibold text-lg text-gray-900 mb-2">
        {service.name}
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-4">{service.description}</p>
      <div className="flex items-center gap-3 text-sm text-gray-500 mb-5">
        <span className="flex items-center gap-1">
          <Clock className="w-4 h-4" /> {service.duration}
        </span>
        <span className="font-bold text-gray-900">{formatINR(service.price)}</span>
      </div>
      <Button onClick={() => onBook?.(service)} className="w-full">
        Book Now
      </Button>
    </div>
  );
}
