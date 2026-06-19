import {
  Compass,
  Filter,
  Sparkles,
  ShoppingBag,
  UserCheck,
  CreditCard,
  type LucideIcon,
} from 'lucide-react';

export interface JourneyLink {
  label: string;
  to: string;
}

export interface JourneyStep {
  step: number;
  /** Short title for the step */
  title: string;
  icon: LucideIcon;
  /** Accent gradient class (Tailwind) */
  accent: string;
  /** What the customer does */
  actor: string;
  /** What the system / platform creates in response */
  system: string;
  /** Live pages / components in the app that participate */
  touches: JourneyLink[];
  /** Data file or store that gets written */
  artifact: string;
}

export const customerJourney: JourneyStep[] = [
  {
    step: 1,
    title: 'Discover',
    icon: Compass,
    accent: 'from-sky-500 to-cyan-500',
    actor:
      'Customer opens Home, Shop, Pet Listings, Adoption Center or a service page.',
    system: 'Search / discovery session created.',
    touches: [
      { label: 'Home', to: '/' },
      { label: 'Shop', to: '/shop' },
      { label: 'Pets', to: '/pets' },
      { label: 'Adoption', to: '/adoption' },
      { label: 'Grooming', to: '/grooming' },
      { label: 'Vet', to: '/vet' },
    ],
    artifact: 'session (in-memory) → analytics event',
  },
  {
    step: 2,
    title: 'Search & filter',
    icon: Filter,
    accent: 'from-indigo-500 to-violet-500',
    actor:
      'Customer searches or filters by pet type, product category, service or appointment date.',
    system: 'Relevant catalog and service results displayed.',
    touches: [
      { label: 'Shop filters', to: '/shop' },
      { label: 'Pet filters', to: '/pets' },
      { label: 'Vet slots', to: '/vet' },
    ],
    artifact: 'URL query params + filtered list',
  },
  {
    step: 3,
    title: 'AI recommendations',
    icon: Sparkles,
    accent: 'from-fuchsia-500 to-pink-500',
    actor:
      'AI suggests pets, products and services based on preference and behaviour.',
    system: 'Recommendation cards generated.',
    touches: [
      { label: 'Find a Pet quiz', to: '/find-pet' },
      { label: 'Chatbot', to: '/' },
      { label: 'Home: Picks for you', to: '/' },
    ],
    artifact: 'Ranked recommendation list',
  },
  {
    step: 4,
    title: 'Add / save / book',
    icon: ShoppingBag,
    accent: 'from-amber-500 to-orange-500',
    actor:
      'Customer adds a product to cart, saves to wishlist, selects a pet, requests an adoption or books a slot.',
    system: 'Cart / booking / request draft created.',
    touches: [
      { label: 'Cart', to: '/cart' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Adoption form', to: '/adoption' },
      { label: 'Vet booking', to: '/vet' },
    ],
    artifact: 'useCart · useWishlist · adoptionRequests draft',
  },
  {
    step: 5,
    title: 'Identify',
    icon: UserCheck,
    accent: 'from-emerald-500 to-teal-500',
    actor: 'Customer logs in or registers.',
    system: 'Customer profile linked to the in-progress transaction.',
    touches: [
      { label: 'Login', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: 'Forgot password', to: '/forgot-password' },
    ],
    artifact: 'useAuth persona + transaction binding',
  },
  {
    step: 6,
    title: 'Pay & confirm',
    icon: CreditCard,
    accent: 'from-rose-500 to-red-500',
    actor:
      'Payment completes via Stripe / Razorpay, or stays pending per the configured rule.',
    system: 'Order / appointment / adoption status updated.',
    touches: [
      { label: 'Checkout', to: '/checkout' },
      { label: 'Order tracking', to: '/dashboard' },
    ],
    artifact: 'orders + appointments + adoptionRequests',
  },
];
