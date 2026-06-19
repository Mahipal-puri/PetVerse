import type { Order } from '@/types';

export const orders: Order[] = [
  {
    id: 'ORD-2026-1042',
    date: '15 Jun 2026',
    status: 'Shipped',
    items: [
      {
        productId: 'pr1',
        name: 'Premium Dry Dog Food',
        image:
          'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&q=80',
        price: 1899,
        qty: 1,
      },
      {
        productId: 'pr5',
        name: 'Leather Dog Collar',
        image:
          'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80',
        price: 799,
        qty: 1,
      },
      {
        productId: 'pr10',
        name: 'Pro Grooming Brush',
        image:
          'https://images.unsplash.com/photo-1581888227599-779811939961?w=400&q=80',
        price: 599,
        qty: 1,
      },
    ],
    subtotal: 3297,
    shipping: 0,
    tax: 165,
    discount: 215,
    total: 3247,
    paymentMethod: 'razorpay',
    address: {
      name: 'Alex Iyer',
      street: 'Flat 402, Indiranagar 12th Main',
      city: 'Bengaluru',
      pin: '560038',
      phone: '+91 98xxx 12345',
    },
    trackingHistory: [
      { status: 'Placed', at: '15 Jun 2026 · 10:14 AM', note: 'Order received' },
      { status: 'Confirmed', at: '15 Jun 2026 · 10:32 AM', note: 'Payment verified' },
      { status: 'Shipped', at: '16 Jun 2026 · 09:00 AM', note: 'Picked up by courier' },
    ],
  },
  {
    id: 'ORD-2026-1031',
    date: '02 Jun 2026',
    status: 'Delivered',
    items: [
      {
        productId: 'pr2',
        name: 'Salmon Cat Food',
        image:
          'https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=400&q=80',
        price: 1499,
        qty: 1,
      },
      {
        productId: 'pr4',
        name: 'Feather Wand for Cats',
        image:
          'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&q=80',
        price: 249,
        qty: 1,
      },
    ],
    subtotal: 1748,
    shipping: 0,
    tax: 87,
    discount: 0,
    total: 1835,
    paymentMethod: 'razorpay',
    address: {
      name: 'Alex Iyer',
      street: 'Flat 402, Indiranagar 12th Main',
      city: 'Bengaluru',
      pin: '560038',
      phone: '+91 98xxx 12345',
    },
    trackingHistory: [
      { status: 'Placed', at: '02 Jun 2026 · 14:22 PM' },
      { status: 'Confirmed', at: '02 Jun 2026 · 14:35 PM' },
      { status: 'Shipped', at: '03 Jun 2026 · 09:00 AM' },
      { status: 'Out for Delivery', at: '04 Jun 2026 · 08:10 AM' },
      { status: 'Delivered', at: '04 Jun 2026 · 13:42 PM', note: 'Handed to recipient' },
    ],
  },
];
