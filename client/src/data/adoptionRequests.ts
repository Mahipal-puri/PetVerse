import type { AdoptionRequest } from '@/types';

export const adoptionRequests: AdoptionRequest[] = [
  {
    id: 'AR-401',
    petId: 'p7',
    petName: 'Charlie',
    petImage:
      'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&q=80',
    applicant: 'Alex Iyer',
    city: 'Bengaluru',
    submittedOn: '15 Jun 2026',
    status: 'Under Review',
    notes: 'Family of 3 in a 3BHK apartment, no other pets currently.',
  },
  {
    id: 'AR-400',
    petId: 'p8',
    petName: 'Mochi',
    petImage:
      'https://images.unsplash.com/photo-1591561582301-7ce6588cc286?w=400&q=80',
    applicant: 'Priya Menon',
    city: 'Chennai',
    submittedOn: '14 Jun 2026',
    status: 'Pending',
    notes: 'Looking for an indoor companion, has experience with rabbits.',
  },
  {
    id: 'AR-399',
    petId: 'p7',
    petName: 'Charlie',
    petImage:
      'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&q=80',
    applicant: 'Karan Patel',
    city: 'Mumbai',
    submittedOn: '12 Jun 2026',
    status: 'Approved',
  },
  {
    id: 'AR-398',
    petId: 'p8',
    petName: 'Mochi',
    petImage:
      'https://images.unsplash.com/photo-1591561582301-7ce6588cc286?w=400&q=80',
    applicant: 'Rohan Tiwari',
    city: 'Pune',
    submittedOn: '10 Jun 2026',
    status: 'Rejected',
    notes: 'Application incomplete after follow-up.',
  },
];
