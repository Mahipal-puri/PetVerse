import { useMemo, useState } from 'react';
import { Sparkles, ArrowLeft, ArrowRight, Wand2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { BlurFadeIn } from '@/components/ui/BlurFadeIn';
import { PetCard } from '@/components/PetCard';
import { pets } from '@/data/pets';
import type { PetSpecies } from '@/types';
import { cn } from '@/lib/utils';

type Lifestyle = 'active' | 'calm' | 'family' | 'apartment';

interface Answers {
  species?: PetSpecies | 'Any';
  size?: 'Small' | 'Medium' | 'Large';
  budget?: number;
  lifestyle?: Lifestyle;
}

const questions = [
  {
    key: 'species' as const,
    title: 'What kind of companion are you looking for?',
    options: ['Dog', 'Cat', 'Bird', 'Fish', 'Small Pet', 'Any'] as Array<
      PetSpecies | 'Any'
    >,
  },
  {
    key: 'size' as const,
    title: 'How much space do you have?',
    options: ['Small', 'Medium', 'Large'] as Array<'Small' | 'Medium' | 'Large'>,
  },
  {
    key: 'lifestyle' as const,
    title: 'Which describes your lifestyle?',
    options: [
      { value: 'active', label: 'Active outdoors' },
      { value: 'calm', label: 'Calm & quiet' },
      { value: 'family', label: 'Family with kids' },
      { value: 'apartment', label: 'Apartment living' },
    ] as Array<{ value: Lifestyle; label: string }>,
  },
  {
    key: 'budget' as const,
    title: 'Your monthly care budget?',
    options: [2000, 5000, 10000, 25000] as number[],
  },
];

export function FindPet() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);

  const matches = useMemo(() => {
    if (!done) return [];
    return pets
      .filter((p) => {
        if (
          answers.species &&
          answers.species !== 'Any' &&
          p.species !== answers.species
        )
          return false;
        if (answers.budget && p.price > answers.budget * 5) return false;
        return true;
      })
      .slice(0, 4);
  }, [done, answers]);

  const q = questions[step];
  const totalSteps = questions.length;
  const progress = ((step + 1) / totalSteps) * 100;

  function selectOption(value: string | number) {
    const next: Answers = { ...answers, [q.key]: value as never };
    setAnswers(next);
    if (step < totalSteps - 1) setStep(step + 1);
    else setDone(true);
  }

  if (done) {
    return (
      <div className="container-pad py-12">
        <BlurFadeIn>
          <div className="text-center mb-10">
            <span className="inline-grid place-items-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </span>
            <Badge color="orange" className="mb-3">
              <Sparkles className="w-3 h-3" /> AI-matched for you
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
              Here are your top matches
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto">
              Based on your answers we found {matches.length} pets that suit your lifestyle.
            </p>
          </div>
        </BlurFadeIn>

        {matches.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-5">
              No pets matched exactly — try widening your criteria.
            </p>
            <Button
              onClick={() => {
                setAnswers({});
                setStep(0);
                setDone(false);
              }}
            >
              Try again
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {matches.map((p, i) => (
                <BlurFadeIn key={p.id} delay={i * 0.1}>
                  <PetCard pet={p} />
                </BlurFadeIn>
              ))}
            </div>
            <div className="text-center">
              <Button
                variant="outline"
                onClick={() => {
                  setAnswers({});
                  setStep(0);
                  setDone(false);
                }}
              >
                Start over
              </Button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="container-pad py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <Badge color="orange" className="mb-3">
            <Wand2 className="w-3 h-3" /> PetCare-AI
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
            Find your perfect pet
          </h1>
          <p className="text-gray-600">
            Answer 4 quick questions — our AI will recommend the best matches.
          </p>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-xs text-gray-500 mb-2 font-medium">
            <span>
              Step {step + 1} of {totalSteps}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-500 to-amber-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-soft border border-gray-100 p-8">
          <h2 className="text-xl font-display font-semibold text-gray-900 mb-6">{q.title}</h2>

          <div className="grid grid-cols-2 gap-3">
            {q.options.map((opt) => {
              const value = typeof opt === 'object' ? opt.value : opt;
              const label = typeof opt === 'object' ? opt.label : String(opt);
              const current = answers[q.key];
              const active = current === value;
              const display =
                q.key === 'budget' && typeof value === 'number'
                  ? `Up to ₹${value.toLocaleString()}`
                  : label;

              return (
                <button
                  key={String(value)}
                  onClick={() => selectOption(value)}
                  className={cn(
                    'p-4 rounded-2xl border text-left transition-colors',
                    active
                      ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-200'
                      : 'border-gray-200 hover:border-gray-300',
                  )}
                >
                  <span className="font-semibold text-gray-900">{display}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-7">
            <Button
              variant="ghost"
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                if (step < totalSteps - 1) setStep(step + 1);
                else setDone(true);
              }}
            >
              Skip <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
