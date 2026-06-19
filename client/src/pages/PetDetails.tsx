import { Link, useParams } from 'react-router-dom';
import { ShieldCheck, Heart, Syringe, ArrowLeft, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/EmptyState';
import { BlurFadeIn } from '@/components/ui/BlurFadeIn';
import { BorderBeam } from '@/components/ui/BorderBeam';
import { ShimmerButton } from '@/components/ui/ShimmerButton';
import { pets } from '@/data/pets';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { ReviewsSection } from '@/components/ReviewsSection';
import { formatINR } from '@/lib/utils';

export function PetDetails() {
  const { id } = useParams();
  const pet = pets.find((p) => p.id === id);

  if (!pet) {
    return (
      <div className="container-pad py-16">
        <EmptyState
          title="We couldn't find that pet"
          description="The pet may have already found a home."
          action={
            <Link to="/pets">
              <Button>Back to all pets</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const related = products.slice(0, 4);

  return (
    <div className="container-pad py-10">
      <Link
        to="/pets"
        className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand-600 mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to pets
      </Link>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 mb-16">
        <BlurFadeIn yOffset={20}>
          <div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-gray-100 shadow-soft">
              <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-3 mt-3">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-100 cursor-pointer hover:border-brand-300 transition-colors"
                >
                  <img
                    src={pet.image}
                    alt=""
                    className="w-full h-full object-cover opacity-70 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </BlurFadeIn>

        <div>
          <BlurFadeIn delay={0.1}>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge color="orange">{pet.species}</Badge>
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
          </BlurFadeIn>

          <BlurFadeIn delay={0.18}>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{pet.name}</h1>
            <p className="text-gray-600 mb-5">
              {pet.breed} · {pet.age}
            </p>
          </BlurFadeIn>

          <BlurFadeIn delay={0.26}>
            <p className="text-base text-gray-700 leading-relaxed mb-6">{pet.description}</p>
          </BlurFadeIn>

          <BlurFadeIn delay={0.32}>
            <div className="grid grid-cols-2 gap-4 mb-7">
              <InfoRow label="Breed" value={pet.breed} />
              <InfoRow label="Age" value={pet.age} />
              <InfoRow label="Species" value={pet.species} />
              <InfoRow label="Availability" value={pet.available ? 'Available' : 'Sold'} />
            </div>
          </BlurFadeIn>

          <BlurFadeIn delay={0.38}>
            <div className="relative overflow-hidden flex items-center gap-4 p-5 bg-brand-50 rounded-2xl mb-6">
              <div>
                <p className="text-xs uppercase tracking-wide text-brand-700 font-semibold mb-1">
                  {pet.forAdoption ? 'Adoption Fee' : 'Price'}
                </p>
                <p className="text-3xl font-extrabold text-gray-900">
                  {pet.forAdoption ? 'Free' : formatINR(pet.price)}
                </p>
              </div>
              <BorderBeam duration={9} size={250} colorFrom="#f97316" colorTo="#fbbf24" />
            </div>
          </BlurFadeIn>

          <BlurFadeIn delay={0.44}>
            <div className="flex flex-wrap gap-3">
              <ShimmerButton className="flex-1 min-w-[180px]">
                {pet.forAdoption ? 'Request Adoption' : 'Reserve Now'}
              </ShimmerButton>
              <Button variant="outline" size="lg">
                <Share2 className="w-4 h-4" /> Share
              </Button>
            </div>
          </BlurFadeIn>

          <BlurFadeIn delay={0.55}>
            <div className="mt-8 p-5 border border-gray-100 rounded-2xl">
              <h3 className="font-display font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Syringe className="w-4 h-4 text-emerald-600" /> Health Records
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex justify-between">
                  <span>Rabies Vaccination</span>
                  <span className="text-emerald-600 font-semibold">Up to date</span>
                </li>
                <li className="flex justify-between">
                  <span>Annual Health Check</span>
                  <span className="text-emerald-600 font-semibold">Completed</span>
                </li>
                <li className="flex justify-between">
                  <span>Deworming</span>
                  <span className="text-emerald-600 font-semibold">Done</span>
                </li>
                <li className="flex justify-between">
                  <span>Next Booster</span>
                  <span className="text-gray-600">In 4 months</span>
                </li>
              </ul>
            </div>
          </BlurFadeIn>
        </div>
      </div>

      <section className="mb-16">
        <BlurFadeIn>
          <ReviewsSection targetId={pet.id} title={`What people say about ${pet.name}`} />
        </BlurFadeIn>
      </section>

      <section>
        <BlurFadeIn>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">You may also like</h2>
        </BlurFadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((p, i) => (
            <BlurFadeIn key={p.id} delay={i * 0.08}>
              <ProductCard product={p} />
            </BlurFadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 bg-gray-50 rounded-xl">
      <p className="text-xs uppercase tracking-wide text-gray-500 mb-0.5">{label}</p>
      <p className="text-sm font-semibold text-gray-900">{value}</p>
    </div>
  );
}
