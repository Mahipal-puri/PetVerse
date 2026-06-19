import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppNotification } from '@/types';

const seed: AppNotification[] = [
  {
    id: 'n1',
    type: 'vaccination',
    title: "Buddy's rabies booster due",
    body: 'Reminder: due in 3 days. Tap to book a vet appointment.',
    time: '2 hours ago',
    read: false,
    href: '/vet',
  },
  {
    id: 'n2',
    type: 'order',
    title: 'Order ORD-2026-1042 shipped',
    body: 'Your package is on its way. Estimated delivery: 18 Jun.',
    time: '5 hours ago',
    read: false,
    href: '/orders/ORD-2026-1042',
  },
  {
    id: 'n3',
    type: 'appointment',
    title: 'Grooming appointment tomorrow',
    body: 'Spa Package with Snugpaws at 11:00. See you then!',
    time: 'Yesterday',
    read: false,
    href: '/dashboard',
  },
  {
    id: 'n4',
    type: 'stock',
    title: 'Back in stock: Premium Dry Dog Food',
    body: 'The product on your wishlist is available again.',
    time: '2 days ago',
    read: true,
    href: '/wishlist',
  },
  {
    id: 'n5',
    type: 'adoption',
    title: 'Adoption request under review',
    body: "Your request for Charlie is being reviewed. We'll update you shortly.",
    time: '3 days ago',
    read: true,
    href: '/dashboard',
  },
];

interface NotificationState {
  items: AppNotification[];
  markRead: (id: string) => void;
  markAllRead: () => void;
  add: (n: AppNotification) => void;
  unread: () => number;
}

export const useNotifications = create<NotificationState>()(
  persist(
    (set, get) => ({
      items: seed,
      markRead: (id) =>
        set((s) => ({
          items: s.items.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),
      markAllRead: () =>
        set((s) => ({ items: s.items.map((n) => ({ ...n, read: true })) })),
      add: (n) => set((s) => ({ items: [n, ...s.items] })),
      unread: () => get().items.filter((n) => !n.read).length,
    }),
    {
      name: 'petverse-notifications',
      // Only persist read state; always start from fresh seed otherwise
      partialize: (state) => ({
        items: state.items.map((n) => ({ ...n })),
      }),
    },
  ),
);
