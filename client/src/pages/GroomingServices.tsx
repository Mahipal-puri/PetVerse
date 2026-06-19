import { useState } from 'react';
import { CheckCircle2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label } from '@/components/ui/Input';
import { ServiceCard } from '@/components/ServiceCard';
import { groomingServices } from '@/data/services';
import type { GroomingService } from '@/types';
import { formatINR, cn } from '@/lib/utils';

const slots = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00'];

export function GroomingServices() {
  const [selected, setSelected] = useState<GroomingService | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  function startBooking(s: GroomingService) {
    setSelected(s);
    setSlot(null);
    setConfirmed(false);
    setTimeout(() => {
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-50 to-amber-50">
        <div className="container-pad py-14 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3">
            Grooming Services
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pamper your pet with certified groomers. Gentle, safe and stress-free.
          </p>
        </div>
      </section>

      <section className="container-pad py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {groomingServices.map((s) => (
            <ServiceCard key={s.id} service={s} onBook={startBooking} />
          ))}
        </div>
      </section>

      <section id="booking" className="container-pad py-12">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-soft border border-gray-100 p-8">
          <div className="flex items-center gap-2 mb-2 text-brand-600">
            <Calendar className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wide">Book a slot</span>
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
            {selected ? `${selected.name} — ${formatINR(selected.price)}` : 'Pick a service first'}
          </h2>

          {confirmed ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
              <h3 className="text-xl font-display font-semibold mb-1">Appointment booked!</h3>
              <p className="text-gray-600">
                We'll send you a confirmation and reminder before the visit.
              </p>
              <Button
                className="mt-5"
                onClick={() => {
                  setConfirmed(false);
                  setSelected(null);
                  setSlot(null);
                }}
              >
                Book another
              </Button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (selected && slot) setConfirmed(true);
              }}
              className={cn(!selected && 'pointer-events-none opacity-50')}
            >
              <Label>Choose a time</Label>
              <div className="flex flex-wrap gap-2 mb-6">
                {slots.map((s) => (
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

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="petName">Pet name</Label>
                  <Input id="petName" required placeholder="Buddy" />
                </div>
                <div>
                  <Label htmlFor="ownerName">Your name</Label>
                  <Input id="ownerName" required placeholder="Your full name" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" required placeholder="+91 …" />
                </div>
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" required />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-6 w-full sm:w-auto"
                disabled={!selected || !slot}
              >
                Confirm booking
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
