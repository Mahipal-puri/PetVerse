import type { GroomingService } from '@/types';

export const groomingServices: GroomingService[] = [
  {
    id: 's1',
    name: 'Bath & Blow Dry',
    description: 'Gentle bath with hypoallergenic shampoo, towel-dry and brush-out.',
    duration: '45 min',
    price: 800,
    icon: 'droplets',
  },
  {
    id: 's2',
    name: 'Full Hair Cut',
    description: 'Breed-specific styling with scissors and clippers by certified groomers.',
    duration: '90 min',
    price: 1500,
    icon: 'scissors',
  },
  {
    id: 's3',
    name: 'Nail Trim & Paw Care',
    description: 'Safe nail trimming, paw pad conditioning and gentle ear cleaning.',
    duration: '20 min',
    price: 400,
    icon: 'sparkles',
  },
  {
    id: 's4',
    name: 'Spa Package',
    description: 'Bath, hair cut, nail trim, ear clean and aromatherapy massage.',
    duration: '2 hrs',
    price: 2500,
    icon: 'flower',
  },
];
