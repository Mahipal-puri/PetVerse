import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Heart,
  Sparkles,
  Stethoscope,
  Bot,
  Wand2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ShimmerButton } from '@/components/ui/ShimmerButton';
import { NumberTicker } from '@/components/ui/NumberTicker';
import { BlurFadeIn } from '@/components/ui/BlurFadeIn';
import { AnimatedGradientText } from '@/components/ui/AnimatedGradientText';
import { BorderBeam } from '@/components/ui/BorderBeam';
import { Marquee } from '@/components/ui/Marquee';
import { PetCard } from '@/components/PetCard';
import { ProductCard } from '@/components/ProductCard';
import { pets } from '@/data/pets';
import { products } from '@/data/products';
import { categories } from '@/data/categories';

export function Home() {
  const featuredPets = pets.filter((p) => !p.forAdoption).slice(0, 4);
  const featuredProducts = products.slice(0, 4);
  const recommendedProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-orange-50 to-amber-50">
        <div className="container-pad py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <BlurFadeIn delay={0.05}>
                <Badge color="orange" className="mb-5">
                  <Sparkles className="w-3 h-3" /> AI-Powered Pet Care
                </Badge>
              </BlurFadeIn>

              <BlurFadeIn delay={0.15}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.05] mb-5">
                  One platform.
                  <br />
                  <AnimatedGradientText>Every pet.</AnimatedGradientText>
                </h1>
              </BlurFadeIn>

              <BlurFadeIn delay={0.3}>
                <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
                  Buy pets and supplies, book grooming and vet appointments, and adopt loving
                  companions — all in one beautifully connected experience.
                </p>
              </BlurFadeIn>

              <BlurFadeIn delay={0.45}>
                <div className="flex flex-wrap gap-3">
                  <Link to="/pets">
                    <ShimmerButton>
                      Explore Pets <ArrowRight className="w-4 h-4 ml-1" />
                    </ShimmerButton>
                  </Link>
                  <Link to="/shop">
                    <Button variant="outline" size="lg">
                      Shop Products
                    </Button>
                  </Link>
                </div>
              </BlurFadeIn>

              <BlurFadeIn delay={0.6}>
                <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
                  <Stat label="Happy Pets" value={10000} suffix="+" />
                  <Stat label="Trusted Vets" value={120} suffix="+" />
                  <Stat label="Adoptions" value={2500} />
                </div>
              </BlurFadeIn>
            </div>

            <BlurFadeIn delay={0.2} yOffset={32}>
              <div className="relative">
                <div className="relative aspect-square max-w-md mx-auto">
                  <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-200 rounded-full blur-3xl opacity-60 animate-pulse" />
                  <div className="absolute -bottom-8 -right-6 w-40 h-40 bg-amber-200 rounded-full blur-3xl opacity-60 animate-pulse" />
                  <img
                    src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=900&q=85"
                    alt="Happy pets"
                    className="relative w-full h-full object-cover rounded-[2rem] shadow-soft-lg"
                  />
                  <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-soft-lg p-3 flex items-center gap-3">
                    <span className="w-10 h-10 grid place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs text-gray-500">Vaccination</p>
                      <p className="text-sm font-semibold">Up to date</p>
                    </div>
                  </div>
                </div>
              </div>
            </BlurFadeIn>
          </div>
        </div>
      </section>

      {/* MARQUEE — brand promises */}
      <section className="border-y border-gray-100 bg-white py-6">
        <Marquee pauseOnHover className="[--duration:35s]">
          {[
            'Free delivery over ₹999',
            '100% vet-approved products',
            '24/7 AI pet assistance',
            'Same-day grooming slots',
            'Trusted by 10,000+ pet parents',
            'Adoption support across India',
          ].map((label) => (
            <div
              key={label}
              className="flex items-center gap-2 px-6 text-sm font-semibold text-gray-700"
            >
              <Sparkles className="w-4 h-4 text-brand-500" />
              {label}
            </div>
          ))}
        </Marquee>
      </section>

      {/* CATEGORIES */}
      <section className="container-pad py-16">
        <BlurFadeIn>
          <SectionHeader
            eyebrow="Browse"
            title="Find your perfect companion"
            description="Five categories of beloved pets, each carefully looked after."
          />
        </BlurFadeIn>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((c, i) => (
            <BlurFadeIn key={c.id} delay={i * 0.08}>
              <Link
                to="/pets"
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-soft hover:shadow-soft-lg transition-shadow block"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-lg font-display font-semibold">{c.name}</p>
                  <p className="text-xs text-white/80">{c.petCount} pets</p>
                </div>
              </Link>
            </BlurFadeIn>
          ))}
        </div>
      </section>

      {/* AI FIND-PET CTA */}
      <section className="container-pad py-8">
        <BlurFadeIn>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-500 to-amber-500 p-8 lg:p-10 text-white">
            <div className="absolute inset-0 opacity-20 pointer-events-none [background:radial-gradient(circle_at_top_right,white_0,transparent_60%)]" />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="max-w-xl">
                <Badge color="orange" className="!bg-white/20 !text-white !ring-white/30 mb-3">
                  <Wand2 className="w-3 h-3" /> PetCare-AI
                </Badge>
                <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">
                  Not sure which pet is right for you?
                </h3>
                <p className="text-white/90 text-sm sm:text-base">
                  Answer 4 quick questions and our AI will match you with pets that suit your
                  space, budget and lifestyle.
                </p>
              </div>
              <Link to="/find-pet">
                <Button
                  size="lg"
                  className="!bg-white !text-brand-700 hover:!bg-gray-50 shadow-soft-lg"
                >
                  Take the quiz <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </BlurFadeIn>
      </section>

      {/* FEATURED PETS */}
      <section className="container-pad py-12">
        <BlurFadeIn>
          <SectionHeader
            eyebrow="Featured"
            title="Meet our newest friends"
            description="Hand-picked pets ready to join your family."
            link={{ to: '/pets', label: 'View all pets' }}
          />
        </BlurFadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPets.map((p, i) => (
            <BlurFadeIn key={p.id} delay={i * 0.1}>
              <PetCard pet={p} />
            </BlurFadeIn>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-pad py-16">
        <BlurFadeIn>
          <SectionHeader
            eyebrow="Services"
            title="Care that goes beyond commerce"
            description="From grooming to vet visits to forever homes."
          />
        </BlurFadeIn>
        <div className="grid md:grid-cols-3 gap-6">
          <BlurFadeIn delay={0.05}>
            <ServiceTile
              icon={<Sparkles className="w-6 h-6" />}
              title="Grooming"
              description="Bath, hair cuts, nail trims and spa packages by certified groomers."
              to="/grooming"
            />
          </BlurFadeIn>
          <BlurFadeIn delay={0.15}>
            <ServiceTile
              icon={<Stethoscope className="w-6 h-6" />}
              title="Veterinary"
              description="Book appointments with experienced vets. Medical records & reminders."
              to="/vet"
            />
          </BlurFadeIn>
          <BlurFadeIn delay={0.25}>
            <ServiceTile
              icon={<Heart className="w-6 h-6" />}
              title="Adoption"
              description="Give a forever home to pets waiting for love. Fully vaccinated and checked."
              to="/adoption"
              highlight
            />
          </BlurFadeIn>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container-pad py-12">
        <BlurFadeIn>
          <SectionHeader
            eyebrow="Shop"
            title="Top picks for your pet"
            link={{ to: '/shop', label: 'Browse shop' }}
          />
        </BlurFadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((p, i) => (
            <BlurFadeIn key={p.id} delay={i * 0.08}>
              <ProductCard product={p} />
            </BlurFadeIn>
          ))}
        </div>
      </section>

      {/* AI RECOMMENDED */}
      <section className="container-pad py-12">
        <BlurFadeIn>
          <SectionHeader
            eyebrow="AI Recommended"
            title="Personalised for you"
            description="Based on top-rated picks and your browsing — refreshed every day."
          />
        </BlurFadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {recommendedProducts.map((p, i) => (
            <BlurFadeIn key={p.id} delay={i * 0.08}>
              <ProductCard product={p} />
            </BlurFadeIn>
          ))}
        </div>
      </section>

      {/* PROMISES */}
      <section className="container-pad py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: <Truck />, title: 'Free Delivery', subtitle: 'On orders above ₹999' },
            { icon: <ShieldCheck />, title: '100% Genuine', subtitle: 'Vet-approved products' },
            { icon: <Bot />, title: 'AI Assistant', subtitle: '24/7 pet care help' },
            { icon: <Heart />, title: 'Care Guarantee', subtitle: 'Happy pets, happy you' },
          ].map((p, i) => (
            <BlurFadeIn key={p.title} delay={i * 0.08}>
              <Promise icon={p.icon} title={p.title} subtitle={p.subtitle} />
            </BlurFadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, suffix = '' }: { label: string; value: number; suffix?: string }) {
  return (
    <div>
      <p className="text-2xl font-display font-bold text-gray-900">
        <NumberTicker value={value} />
        {suffix}
      </p>
      <p className="text-xs text-gray-600 mt-0.5">{label}</p>
    </div>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  link?: { to: string; label: string };
}

function SectionHeader({ eyebrow, title, description, link }: SectionHeaderProps) {
  return (
    <div className="flex items-end justify-between gap-4 mb-8">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600 mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900">{title}</h2>
        {description && (
          <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-xl">{description}</p>
        )}
      </div>
      {link && (
        <Link
          to={link.to}
          className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          {link.label} <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

interface ServiceTileProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  to: string;
  highlight?: boolean;
}

function ServiceTile({ icon, title, description, to, highlight }: ServiceTileProps) {
  return (
    <Link
      to={to}
      className="group relative bg-white rounded-2xl shadow-soft border border-gray-100 p-7 hover:shadow-soft-lg hover:-translate-y-1 transition-all overflow-hidden block"
    >
      <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 grid place-items-center mb-4">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-xl text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-4">{description}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 group-hover:gap-2 transition-all">
        Learn more <ArrowRight className="w-4 h-4" />
      </span>
      {highlight && <BorderBeam duration={10} size={220} />}
    </Link>
  );
}

function Promise({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-soft">
      <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 grid place-items-center">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-gray-900">{title}</p>
        <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}
