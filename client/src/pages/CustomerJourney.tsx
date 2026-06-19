import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  PawPrint,
  CheckCircle2,
  Database,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { customerJourney } from '@/data/customerJourney';
import { cn } from '@/lib/utils';

export function CustomerJourney() {
  const [progress, setProgress] = useState(1);
  const total = customerJourney.length;

  function next() {
    setProgress((p) => (p < total ? p + 1 : 1));
  }
  function reset() {
    setProgress(1);
  }

  return (
    <div className="bg-gray-50/60 min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-indigo-900/70 text-white">
        <div className="container-pad py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-5"
          >
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>

          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-200 bg-white/5 rounded-full px-3 py-1 mb-3">
                <PawPrint className="w-3.5 h-3.5" />
                Customer Journey Flow
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                From first browse to confirmed transaction
              </h1>
              <p className="text-white/75 mt-2 max-w-2xl">
                Every customer action triggers a system response. Six steps cover discovery,
                AI recommendations, cart / booking drafts, identity and payment.
              </p>
            </div>

            {/* Mini simulator */}
            <div className="bg-white/5 backdrop-blur rounded-2xl ring-1 ring-white/10 p-4 min-w-[260px]">
              <p className="text-xs uppercase tracking-wider text-white/60 font-semibold mb-2">
                Walk through
              </p>
              <p className="font-display text-2xl font-bold leading-none">
                Step {progress}{' '}
                <span className="text-white/40 text-base font-medium">/ {total}</span>
              </p>
              <p className="text-sm text-white/70 mt-1 truncate">
                {customerJourney[progress - 1].title}
              </p>
              <div className="flex gap-2 mt-4">
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={next}
                >
                  {progress === total ? 'Restart' : 'Next step'}{' '}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <button
                  onClick={reset}
                  className="text-xs text-white/70 hover:text-white px-2"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Progress dots */}
          <div className="mt-8 flex items-center gap-2">
            {customerJourney.map((s) => (
              <button
                key={s.step}
                onClick={() => setProgress(s.step)}
                className={cn(
                  'h-2 rounded-full transition-all',
                  s.step <= progress ? 'bg-white' : 'bg-white/15',
                  s.step === progress ? 'w-10' : 'w-6',
                )}
                aria-label={`Jump to step ${s.step}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="container-pad mt-10">
        <div className="relative">
          {/* Vertical guideline */}
          <div className="absolute left-5 sm:left-7 top-0 bottom-0 w-px bg-gradient-to-b from-gray-200 via-gray-200 to-transparent" />

          <ol className="space-y-6">
            {customerJourney.map((s) => {
              const Icon = s.icon;
              const isDone = s.step < progress;
              const isActive = s.step === progress;
              const isFuture = s.step > progress;

              return (
                <li key={s.step} className="relative pl-14 sm:pl-20">
                  {/* Step node */}
                  <div
                    className={cn(
                      'absolute left-0 top-0 w-11 sm:w-14 h-11 sm:h-14 rounded-2xl grid place-items-center text-white shadow-soft transition-all',
                      'bg-gradient-to-br',
                      s.accent,
                      isFuture && 'opacity-40 grayscale-[40%]',
                      isActive && 'ring-4 ring-white scale-105',
                    )}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 sm:w-6 h-5 sm:h-6" />
                    ) : (
                      <Icon className="w-5 sm:w-6 h-5 sm:h-6" />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className={cn(
                      'rounded-2xl border bg-white shadow-soft overflow-hidden transition-all',
                      isActive
                        ? 'border-brand-300 ring-2 ring-brand-100'
                        : 'border-gray-100',
                      isFuture && 'opacity-70',
                    )}
                  >
                    {/* Header */}
                    <div className="flex items-center gap-3 px-5 sm:px-6 pt-5">
                      <span
                        className={cn(
                          'text-xs font-bold tracking-wider uppercase px-2 py-0.5 rounded-full ring-1 ring-inset',
                          isActive
                            ? 'bg-brand-50 text-brand-700 ring-brand-200'
                            : 'bg-gray-50 text-gray-500 ring-gray-200',
                        )}
                      >
                        Step {s.step}
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-gray-900">
                        {s.title}
                      </h2>
                    </div>

                    {/* Action ⇄ Result columns */}
                    <div className="grid md:grid-cols-2 gap-px bg-gray-100 mt-5">
                      {/* Actor */}
                      <div className="bg-white p-5 sm:p-6">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                          Customer action
                        </p>
                        <p className="text-gray-900 leading-relaxed">{s.actor}</p>

                        {s.touches.length > 0 && (
                          <>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-5 mb-2">
                              Live in the app
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {s.touches.map((t) => (
                                <Link
                                  key={t.to + t.label}
                                  to={t.to}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 ring-1 ring-inset ring-brand-200 px-2.5 py-1 rounded-full transition-colors"
                                >
                                  {t.label}
                                  <ArrowRight className="w-3 h-3" />
                                </Link>
                              ))}
                            </div>
                          </>
                        )}
                      </div>

                      {/* System */}
                      <div className="bg-gray-50/50 p-5 sm:p-6">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2 inline-flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3" />
                          System response
                        </p>
                        <p className="text-gray-900 leading-relaxed">{s.system}</p>

                        <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mt-5 mb-2 inline-flex items-center gap-1.5">
                          <Database className="w-3 h-3" />
                          Artifact created
                        </p>
                        <code className="text-xs text-indigo-700 bg-indigo-50 ring-1 ring-inset ring-indigo-100 px-2 py-1 rounded-md break-words">
                          {s.artifact}
                        </code>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* End card */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-soft">
          <div>
            <p className="font-display text-xl font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" /> Journey complete
            </p>
            <p className="text-white/85 text-sm mt-1">
              Order, appointment or adoption record is now live in the customer's dashboard
              and visible to the relevant staff portal.
            </p>
          </div>
          <Link to="/dashboard">
            <Button variant="primary" className="!bg-white !text-gray-900 hover:!bg-white/90">
              Open my dashboard <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        {/* Companion link */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Looking for the staff side of these flows?{' '}
          <Link to="/permissions" className="text-brand-600 font-semibold hover:text-brand-700">
            See the role permissions matrix →
          </Link>
        </div>
      </div>
    </div>
  );
}
