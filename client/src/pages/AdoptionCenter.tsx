import { useState } from 'react';
import { Heart, ClipboardList, Home as HomeIcon, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label, TextArea } from '@/components/ui/Input';
import { PetCard } from '@/components/PetCard';
import { pets } from '@/data/pets';

const steps = [
  { icon: Heart, title: 'Browse', desc: 'Find a pet whose story speaks to you.' },
  { icon: ClipboardList, title: 'Apply', desc: 'Fill out our short adoption request form.' },
  { icon: CheckCircle2, title: 'Approve', desc: 'Our team reviews and approves your application.' },
  { icon: HomeIcon, title: 'Welcome', desc: 'Bring your new family member home for good.' },
];

export function AdoptionCenter() {
  const adoptionPets = pets.filter((p) => p.forAdoption);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <section className="bg-gradient-to-br from-emerald-50 via-brand-50 to-amber-50">
        <div className="container-pad py-16 lg:py-20 text-center">
          <Heart className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Open your home, open your heart
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Every adopted pet means a life saved and a family completed. Meet the friends waiting
            for you.
          </p>
        </div>
      </section>

      <section className="container-pad py-14">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-8 text-center">
          How adoption works
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6 relative"
            >
              <span className="absolute top-4 right-5 text-xs font-bold text-brand-500">
                STEP {i + 1}
              </span>
              <s.icon className="w-7 h-7 text-brand-500 mb-4" />
              <h3 className="font-display font-semibold text-lg text-gray-900 mb-1">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-pad py-10">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Available for adoption</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {adoptionPets.map((p) => (
            <PetCard key={p.id} pet={p} />
          ))}
        </div>
      </section>

      <section className="container-pad py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-soft border border-gray-100 p-8 sm:p-10">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Start your adoption request</h2>
          <p className="text-gray-600 mb-7">
            Fill in your details and our adoption team will be in touch within 48 hours.
          </p>

          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
              <h3 className="text-xl font-display font-semibold mb-1">Request received!</h3>
              <p className="text-gray-600">
                Thank you. We'll review and reach out to you very soon.
              </p>
              <Button className="mt-5" onClick={() => setSubmitted(false)}>
                Submit another
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="grid sm:grid-cols-2 gap-5"
            >
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" required placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="you@example.com" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" required placeholder="+91 …" />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" required placeholder="Bengaluru" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="pet">Which pet?</Label>
                <Input id="pet" required placeholder="Charlie, Mochi, or 'Any'" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="notes">Tell us about your home</Label>
                <TextArea
                  id="notes"
                  placeholder="Other pets, family setup, why you'd like to adopt…"
                />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Submit Adoption Request
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
