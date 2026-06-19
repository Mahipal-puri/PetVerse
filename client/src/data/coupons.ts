import type { Coupon } from '@/types';

export const coupons: Coupon[] = [
  {
    code: 'PETLOVE10',
    label: '10% off all pet products',
    kind: 'percent',
    value: 10,
    minOrder: 500,
  },
  {
    code: 'WELCOME50',
    label: 'Flat ₹50 off your first order',
    kind: 'flat',
    value: 50,
  },
  {
    code: 'PAWS200',
    label: 'Flat ₹200 off above ₹2,000',
    kind: 'flat',
    value: 200,
    minOrder: 2000,
  },
];
