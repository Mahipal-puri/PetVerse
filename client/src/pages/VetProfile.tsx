import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  MapPin,
  Globe,
  Linkedin,
  Share2,
  Bookmark,
  Award,
  GraduationCap,
  Languages,
  Stethoscope,
  Calendar,
  CheckCircle2,
  Clock,
  IndianRupee,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input, Label, TextArea } from '@/components/ui/Input';
import { EmptyState } from '@/components/EmptyState';
import { ReviewsSection } from '@/components/ReviewsSection';
import { BlurFadeIn } from '@/components/ui/BlurFadeIn';
import { VetCard } from '@/components/VetCard';
import { vets } from '@/data/vets';
import type { WeekDay } from '@/types';
import { cn, formatINR } from '@/lib/utils';

const days: WeekDay[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'education', label: 'Early life and education' },
  { id: 'career', label: 'Career' },
  { id: 'expertise', label: 'Specialties and expertise' },
  { id: 'awards', label: 'Awards and certifications' },
  { id: 'schedule', label: 'Weekly schedule' },
  { id: 'book', label: 'Book an appointment' },
  { id: 'reviews', label: 'Patient reviews' },
  { id: 'references', label: 'References & external links' },
];

export function VetProfile() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const preselectedSlot = params.get('slot');

  const vet = vets.find((v) => v.id === id);
  const related = useMemo(
    () => vets.filter((v) => v.id !== id).slice(0, 3),
    [id],
  );

  const [selectedDay, setSelectedDay] = useState<WeekDay>(() => {
    const today = new Date().getDay(); // 0 = Sun
    const map: WeekDay[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return map[today];
  });
  const [slot, setSlot] = useState<string | null>(preselectedSlot);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (preselectedSlot) {
      const t = window.setTimeout(() => {
        document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return () => clearTimeout(t);
    }
  }, [preselectedSlot]);

  if (!vet) {
    return (
      <div className="container-pad py-16">
        <EmptyState
          title="We couldn't find that veterinarian"
          description="The profile may have been moved."
          action={
            <Link to="/vet">
              <Button>Back to all vets</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const slotsForDay = vet.weeklySchedule[selectedDay] ?? [];

  return (
    <div className="bg-gray-50/60 min-h-screen">
      <div className="container-pad py-8 lg:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-5" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-brand-600">
            Home
          </Link>
          <span>›</span>
          <Link to="/vet" className="hover:text-brand-600">
            Veterinarians
          </Link>
          <span>›</span>
          <span className="text-gray-700 font-medium">{vet.name}</span>
        </nav>

        {/* Back link */}
        <Link
          to="/vet"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to all veterinarians
        </Link>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-10 items-start">
          {/* MAIN COLUMN */}
          <main>
            {/* Title bar */}
            <BlurFadeIn>
              <header className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 mb-5">
                <div className="flex flex-wrap items-start gap-2 mb-2">
                  {vet.specialties.slice(0, 2).map((s) => (
                    <Badge key={s} color="orange">
                      {s}
                    </Badge>
                  ))}
                  <Badge color="emerald">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </Badge>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                  {vet.name}
                </h1>
                <p className="text-base sm:text-lg text-gray-600 italic mt-1">
                  {vet.subtitle ?? vet.specialty}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-semibold text-gray-900">{vet.rating}</span>
                    <span className="text-gray-500">({vet.reviewsCount} reviews)</span>
                  </span>
                  <span>·</span>
                  <span>{vet.experience} experience</span>
                  <span>·</span>
                  <span>{vet.patientsHelped.toLocaleString('en-IN')} patients</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-5">
                  <a href="#book">
                    <Button>
                      <Calendar className="w-4 h-4" /> Book appointment
                    </Button>
                  </a>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4" /> Share
                  </Button>
                  <Button variant="ghost">
                    <Bookmark className="w-4 h-4" /> Save
                  </Button>
                </div>
              </header>
            </BlurFadeIn>

            {/* Table of contents */}
            <BlurFadeIn delay={0.05}>
              <aside className="bg-white border border-gray-200 rounded-2xl p-5 mb-5">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-2">
                  Contents
                </p>
                <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="text-brand-600 hover:underline"
                      >
                        {i + 1}. {s.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </aside>
            </BlurFadeIn>

            {/* Body */}
            <article className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 prose-style">
              <BlurFadeIn>
                <section id="overview" className="mb-8">
                  {vet.bio.map((p, i) => (
                    <p
                      key={i}
                      className={cn(
                        'text-gray-800 leading-relaxed',
                        i === 0 ? 'text-base lg:text-lg mb-4' : 'text-base mb-4',
                      )}
                    >
                      {p}
                    </p>
                  ))}
                </section>
              </BlurFadeIn>

              {/* Education */}
              <Section
                id="education"
                title="Early life and education"
                icon={GraduationCap}
              >
                {vet.born && (
                  <p className="text-gray-800 leading-relaxed mb-4">
                    Born on {vet.born.date} in {vet.born.place}.
                  </p>
                )}
                <ul className="space-y-3">
                  {vet.education.map((e, i) => (
                    <li
                      key={i}
                      className="flex gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0"
                    >
                      <span className="text-xs font-mono text-gray-500 pt-1 flex-shrink-0 w-12">
                        {e.year}
                      </span>
                      <div>
                        <p className="font-semibold text-gray-900">{e.degree}</p>
                        <p className="text-sm text-gray-600">{e.institution}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Section>

              {/* Career */}
              <Section id="career" title="Career" icon={Stethoscope}>
                <p className="text-gray-800 leading-relaxed">
                  {vet.name.replace(/^Dr\. /, '')} currently practices at{' '}
                  <strong>{vet.clinic.name}</strong> in Bengaluru and consults under PetVerse. Her
                  practice focuses on{' '}
                  {vet.specialties.slice(0, -1).join(', ').toLowerCase()} and{' '}
                  {vet.specialties[vet.specialties.length - 1].toLowerCase()}. Across{' '}
                  {vet.experience} of practice she has helped over{' '}
                  {vet.patientsHelped.toLocaleString('en-IN')} animals and is licensed under
                  registration <code className="font-mono text-sm bg-gray-100 px-1.5 rounded">{vet.license}</code>.
                </p>
              </Section>

              {/* Specialties */}
              <Section id="expertise" title="Specialties and expertise" icon={Stethoscope}>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {vet.specialties.map((s) => (
                    <li
                      key={s}
                      className="flex items-start gap-2 text-gray-800 text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Section>

              {/* Awards & Certifications */}
              <Section
                id="awards"
                title="Awards and certifications"
                icon={Award}
              >
                {vet.awards.length > 0 && (
                  <div className="mb-5">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-2">
                      Awards
                    </h3>
                    <ul className="space-y-1.5">
                      {vet.awards.map((a) => (
                        <li
                          key={a}
                          className="flex gap-2 text-gray-800 text-sm leading-relaxed"
                        >
                          <span className="text-amber-500">🏆</span>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-2">
                    Certifications & memberships
                  </h3>
                  <ul className="space-y-1.5">
                    {vet.certifications.map((c) => (
                      <li
                        key={c}
                        className="flex gap-2 text-gray-800 text-sm leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Section>

              {/* Weekly schedule */}
              <Section id="schedule" title="Weekly schedule" icon={Clock}>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                    <thead className="bg-gray-50 text-gray-700 text-xs uppercase tracking-wide">
                      <tr>
                        <th className="px-4 py-2.5 text-left font-semibold">Day</th>
                        <th className="px-4 py-2.5 text-left font-semibold">Slots</th>
                      </tr>
                    </thead>
                    <tbody>
                      {days.map((d) => {
                        const slots = vet.weeklySchedule[d];
                        return (
                          <tr
                            key={d}
                            className="border-t border-gray-100 hover:bg-gray-50/50"
                          >
                            <td className="px-4 py-2.5 font-semibold text-gray-900">{d}</td>
                            <td className="px-4 py-2.5 text-gray-700">
                              {slots.length === 0 ? (
                                <span className="text-gray-400">Closed</span>
                              ) : (
                                slots.join(' · ')
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Section>

              {/* Booking */}
              <Section id="book" title="Book an appointment" icon={Calendar}>
                {booked ? (
                  <div className="text-center py-6">
                    <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-3" />
                    <h3 className="text-lg font-display font-semibold mb-1">
                      Appointment confirmed!
                    </h3>
                    <p className="text-sm text-gray-600">
                      A confirmation email is on its way. You can also view it in your dashboard.
                    </p>
                    <div className="flex justify-center gap-2 mt-5">
                      <Link to="/dashboard">
                        <Button>Go to dashboard</Button>
                      </Link>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setBooked(false);
                          setSlot(null);
                        }}
                      >
                        Book another
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (slot) setBooked(true);
                    }}
                  >
                    <Label>Choose a day</Label>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {days.map((d) => {
                        const closed = vet.weeklySchedule[d].length === 0;
                        const active = selectedDay === d;
                        return (
                          <button
                            type="button"
                            key={d}
                            disabled={closed}
                            onClick={() => {
                              setSelectedDay(d);
                              setSlot(null);
                            }}
                            className={cn(
                              'px-4 py-2 rounded-full text-sm font-medium border transition-colors',
                              active
                                ? 'bg-brand-500 text-white border-brand-500'
                                : closed
                                  ? 'bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed'
                                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50',
                            )}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>

                    <Label>Available slots on {selectedDay}</Label>
                    {slotsForDay.length === 0 ? (
                      <p className="text-sm text-gray-500 mb-5">No slots that day.</p>
                    ) : (
                      <div className="flex flex-wrap gap-2 mb-5">
                        {slotsForDay.map((s) => (
                          <button
                            type="button"
                            key={s}
                            onClick={() => setSlot(s)}
                            className={cn(
                              'px-4 py-2 rounded-full text-sm font-medium border transition-colors',
                              slot === s
                                ? 'bg-brand-500 text-white border-brand-500'
                                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50',
                            )}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <Label htmlFor="vp-pet">Pet name</Label>
                        <Input id="vp-pet" required placeholder="Buddy" />
                      </div>
                      <div>
                        <Label htmlFor="vp-owner">Your name</Label>
                        <Input id="vp-owner" required placeholder="Your full name" />
                      </div>
                      <div>
                        <Label htmlFor="vp-phone">Phone</Label>
                        <Input id="vp-phone" required placeholder="+91 …" />
                      </div>
                      <div>
                        <Label htmlFor="vp-date">Date</Label>
                        <Input id="vp-date" type="date" required />
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="vp-reason">Reason for visit</Label>
                        <TextArea
                          id="vp-reason"
                          placeholder="Vaccination, regular checkup, symptoms…"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-brand-50 rounded-xl mb-4">
                      <div className="text-sm">
                        <p className="text-gray-600">Consultation fee</p>
                        <p className="font-bold text-lg text-gray-900">
                          {formatINR(vet.consultationFee)}
                        </p>
                      </div>
                      <div className="text-right text-sm">
                        <p className="text-gray-600">Slot</p>
                        <p className="font-bold text-lg text-gray-900">
                          {slot ? `${selectedDay} · ${slot}` : 'Pick a slot above'}
                        </p>
                      </div>
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={!slot}>
                      Confirm Booking
                    </Button>
                  </form>
                )}
              </Section>

              {/* Reviews */}
              <section id="reviews" className="mt-8 pt-8 border-t border-gray-100">
                <ReviewsSection
                  targetId={vet.id}
                  title={`Patient reviews of ${vet.name}`}
                />
              </section>

              {/* References */}
              <Section id="references" title="References and external links" icon={Globe}>
                <ul className="text-sm space-y-2 text-gray-700">
                  <li>
                    <span className="font-semibold">1.</span> Indian Veterinary Council, License
                    Registry. <code className="font-mono text-xs bg-gray-100 px-1.5 rounded">{vet.license}</code>
                  </li>
                  <li>
                    <span className="font-semibold">2.</span> {vet.clinic.name} — Bengaluru.
                  </li>
                  <li>
                    <span className="font-semibold">3.</span> PetVerse Practitioner Directory
                    (2026).
                  </li>
                </ul>
                {vet.socials && (
                  <div className="flex flex-wrap gap-3 mt-5">
                    {vet.socials.website && (
                      <a
                        href={vet.socials.website}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline"
                      >
                        <Globe className="w-4 h-4" /> Personal website
                      </a>
                    )}
                    {vet.socials.linkedin && (
                      <a
                        href={vet.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline"
                      >
                        <Linkedin className="w-4 h-4" /> LinkedIn
                      </a>
                    )}
                    {vet.socials.research && (
                      <a
                        href={vet.socials.research}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline"
                      >
                        <Globe className="w-4 h-4" /> ORCID / Research
                      </a>
                    )}
                  </div>
                )}
              </Section>
            </article>

            {/* See also */}
            <section className="mt-10">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-5">
                Related veterinarians
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((v) => (
                  <VetCard key={v.id} vet={v} />
                ))}
              </div>
            </section>
          </main>

          {/* INFOBOX (Wikipedia-style) */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-white border border-gray-300 rounded-xl overflow-hidden text-sm">
              {/* Banner */}
              <div className="bg-gray-100 text-center font-display font-bold text-gray-900 px-4 py-3 border-b border-gray-300">
                {vet.name}
              </div>

              {/* Photo */}
              <div className="bg-gray-50 px-4 pt-4 pb-2 text-center">
                <img
                  src={vet.image}
                  alt={vet.name}
                  className="w-full max-w-[260px] mx-auto aspect-square object-cover rounded-md border border-gray-200"
                />
                <p className="text-xs italic text-gray-600 mt-2 leading-snug">
                  {vet.honorific ?? 'Dr.'} {vet.name.replace(/^Dr\. /, '')} at her clinic in
                  Bengaluru.
                </p>
              </div>

              {/* Quick stats (Google panel feel) */}
              <div className="border-t border-gray-200 grid grid-cols-3 text-center divide-x divide-gray-200">
                <div className="py-3">
                  <p className="text-base font-bold text-gray-900">{vet.rating}</p>
                  <p className="text-[10px] uppercase tracking-wide text-gray-500">Rating</p>
                </div>
                <div className="py-3">
                  <p className="text-base font-bold text-gray-900">{vet.reviewsCount}</p>
                  <p className="text-[10px] uppercase tracking-wide text-gray-500">Reviews</p>
                </div>
                <div className="py-3">
                  <p className="text-base font-bold text-gray-900">
                    {(vet.patientsHelped / 1000).toFixed(1)}k
                  </p>
                  <p className="text-[10px] uppercase tracking-wide text-gray-500">Patients</p>
                </div>
              </div>

              {/* Infobox rows */}
              <dl className="text-xs">
                {vet.born && <InfoRow label="Born" value={`${vet.born.date} in ${vet.born.place}`} />}
                {vet.nationality && <InfoRow label="Nationality" value={vet.nationality} />}
                <InfoRow
                  label="Education"
                  value={
                    <ul className="space-y-1">
                      {vet.education.map((e, i) => (
                        <li key={i}>
                          {e.degree} <span className="text-gray-500">({e.year})</span>
                        </li>
                      ))}
                    </ul>
                  }
                />
                <InfoRow
                  label="Specialty"
                  value={
                    <ul className="space-y-0.5">
                      {vet.specialties.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  }
                />
                <InfoRow label="Years active" value={vet.experience} />
                <InfoRow
                  label="Languages"
                  value={
                    <div className="flex flex-wrap gap-1">
                      {vet.languages.map((l) => (
                        <span
                          key={l}
                          className="inline-block px-1.5 py-0.5 bg-gray-100 rounded text-[11px]"
                        >
                          {l}
                        </span>
                      ))}
                    </div>
                  }
                />
                <InfoRow
                  label="License"
                  value={<code className="font-mono text-[11px]">{vet.license}</code>}
                />
                <InfoRow
                  label="Workplace"
                  value={
                    <span className="text-gray-700">
                      {vet.clinic.name}
                      <br />
                      <span className="text-gray-500 text-[11px]">{vet.clinic.address}</span>
                    </span>
                  }
                />
                <InfoRow
                  label="Consultation fee"
                  value={
                    <span className="flex items-center gap-0.5 font-semibold">
                      <IndianRupee className="w-3 h-3" />
                      {vet.consultationFee.toLocaleString('en-IN')}
                    </span>
                  }
                />
                <InfoRow
                  label="Notable awards"
                  value={
                    <ul className="space-y-1">
                      {vet.awards.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  }
                />
              </dl>
            </div>

            {/* Quick Google-panel-style action card */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 mt-4 space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">{vet.clinic.name}</p>
                  <p className="text-xs text-gray-600">{vet.clinic.address}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-gray-900">
                  Open today:{' '}
                  <span className="font-semibold text-emerald-600">
                    {vet.weeklySchedule[selectedDay].length > 0
                      ? `${vet.weeklySchedule[selectedDay][0]} – ${
                          vet.weeklySchedule[selectedDay][vet.weeklySchedule[selectedDay].length - 1]
                        }`
                      : 'Closed'}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Languages className="w-4 h-4 text-gray-500" />
                <span className="text-gray-900">{vet.languages.join(', ')}</span>
              </div>
              <a href="#book" className="block">
                <Button className="w-full">
                  <Calendar className="w-4 h-4" /> Book {formatINR(vet.consultationFee)}
                </Button>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[auto_1fr] border-t border-gray-200">
      <dt className="bg-gray-50 px-3 py-2 font-bold text-gray-700 text-[11px] uppercase tracking-wide align-top w-32">
        {label}
      </dt>
      <dd className="px-3 py-2 text-gray-800 leading-relaxed">{value}</dd>
    </div>
  );
}

interface SectionProps {
  id: string;
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

function Section({ id, title, icon: Icon, children }: SectionProps) {
  return (
    <BlurFadeIn>
      <section id={id} className="mt-8 pt-8 border-t border-gray-100">
        <h2 className="font-display text-2xl font-extrabold text-gray-900 mb-4 flex items-center gap-2 scroll-mt-24">
          <Icon className="w-5 h-5 text-brand-500" />
          {title}
        </h2>
        {children}
      </section>
    </BlurFadeIn>
  );
}
