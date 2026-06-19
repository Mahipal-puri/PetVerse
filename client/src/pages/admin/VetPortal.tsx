import { useState } from 'react';
import {
  Activity,
  Calendar,
  FileText,
  Syringe,
  Pill,
  UserCog,
  Stethoscope,
  Clock,
  ChevronRight,
  Check,
  X,
  Plus,
  Power,
} from 'lucide-react';
import { AdminShell, PanelCard, StatCard } from '@/components/layout/AdminShell';
import { RoleGuard } from '@/components/RoleGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Label, TextArea } from '@/components/ui/Input';
import { medicalRecords } from '@/data/medicalRecords';
import { vets } from '@/data/vets';
import type { WeekDay } from '@/types';
import { cn, formatINR } from '@/lib/utils';

type Tab = 'overview' | 'schedule' | 'records' | 'vaccinations' | 'prescriptions' | 'profile';

const tabs = [
  { id: 'overview' as const, label: 'Overview', icon: Activity },
  { id: 'schedule' as const, label: 'Schedule', icon: Calendar },
  { id: 'records' as const, label: 'Medical Records', icon: FileText },
  { id: 'vaccinations' as const, label: 'Vaccinations', icon: Syringe },
  { id: 'prescriptions' as const, label: 'Prescriptions', icon: Pill },
  { id: 'profile' as const, label: 'My Profile', icon: UserCog },
];

const days: WeekDay[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

type AppointmentStatus = 'Confirmed' | 'Pending' | 'Rejected';

interface Appointment {
  id: string;
  time: string;
  pet: string;
  owner: string;
  reason: string;
  status: AppointmentStatus;
}

const seedAppointments: Appointment[] = [
  { id: 'a1', time: '09:00', pet: 'Buddy', owner: 'Alex Iyer', reason: 'Vaccination booster', status: 'Confirmed' },
  { id: 'a2', time: '10:30', pet: 'Luna', owner: 'Priya Menon', reason: 'Annual checkup', status: 'Confirmed' },
  { id: 'a3', time: '14:00', pet: 'Rocky', owner: 'Karan Patel', reason: 'Follow-up', status: 'Confirmed' },
  { id: 'a4', time: '16:00', pet: 'Sky', owner: 'Sangeeta Rao', reason: 'Beak injury check', status: 'Pending' },
  { id: 'a5', time: '17:30', pet: 'Mochi', owner: 'Riya Banerjee', reason: 'Dental cleaning', status: 'Pending' },
];

const vaccinationsDue = [
  { pet: 'Buddy', owner: 'Alex Iyer', vaccine: 'Rabies booster', due: 'In 3 days' },
  { pet: 'Luna', owner: 'Priya Menon', vaccine: 'FVRCP annual', due: 'In 5 days' },
  { pet: 'Charlie', owner: 'Rohan T.', vaccine: 'DHPP', due: 'In 1 week' },
  { pet: 'Mochi', owner: 'Priya Menon', vaccine: 'RHDV2', due: 'In 2 weeks' },
];

export function VetPortal() {
  return (
    <RoleGuard allow={['veterinarian', 'super-admin']}>
      <VetInner />
    </RoleGuard>
  );
}

function VetInner() {
  const [tab, setTab] = useState<Tab>('overview');
  // For demo, vet portal uses Dr. Anika's data
  const me = vets[0];

  // Shared, editable state for the duty toggle, weekly schedule and appointments.
  const [onDuty, setOnDuty] = useState(true);
  const [schedule, setSchedule] = useState(() => ({ ...me.weeklySchedule }));
  const [appointments, setAppointments] = useState<Appointment[]>(seedAppointments);

  const setAppointmentStatus = (id: string, status: AppointmentStatus) =>
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));

  return (
    <AdminShell
      role="veterinarian"
      title={`Dr. ${me.name.replace(/^Dr\. /, '')}`}
      subtitle="Manage your schedule, medical records and prescriptions."
      tabs={tabs}
      active={tab}
      onChange={(id) => setTab(id as Tab)}
    >
      {tab === 'overview' && (
        <Overview
          onDuty={onDuty}
          appointments={appointments}
          onAccept={(id) => setAppointmentStatus(id, 'Confirmed')}
          onReject={(id) => setAppointmentStatus(id, 'Rejected')}
        />
      )}
      {tab === 'schedule' && (
        <SchedulePanel
          onDuty={onDuty}
          setOnDuty={setOnDuty}
          schedule={schedule}
          setSchedule={setSchedule}
          appointments={appointments}
          onAccept={(id) => setAppointmentStatus(id, 'Confirmed')}
          onReject={(id) => setAppointmentStatus(id, 'Rejected')}
        />
      )}
      {tab === 'records' && <RecordsPanel />}
      {tab === 'vaccinations' && <VaccinationsPanel />}
      {tab === 'prescriptions' && <PrescriptionsPanel />}
      {tab === 'profile' && <ProfilePanel />}
    </AdminShell>
  );
}

interface OverviewProps {
  onDuty: boolean;
  appointments: Appointment[];
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
}

function Overview({ onDuty, appointments, onAccept, onReject }: OverviewProps) {
  const visible = appointments.filter((a) => a.status !== 'Rejected');
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Appointments today"
          value={String(visible.length)}
          icon={Calendar}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Vaccinations due"
          value={String(vaccinationsDue.length)}
          icon={Syringe}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Records (30d)"
          value="48"
          icon={FileText}
          color="bg-brand-50 text-brand-600"
        />
        <StatCard
          label="Prescriptions issued"
          value="22"
          icon={Pill}
          color="bg-rose-50 text-rose-600"
        />
      </div>

      <div
        className={cn(
          'flex items-center justify-between gap-3 rounded-2xl border p-4',
          onDuty
            ? 'bg-emerald-50/60 border-emerald-200'
            : 'bg-gray-100 border-gray-200',
        )}
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'w-10 h-10 rounded-xl grid place-items-center text-white',
              onDuty ? 'bg-emerald-500' : 'bg-gray-400',
            )}
          >
            <Power className="w-5 h-5" />
          </span>
          <div>
            <p className="font-semibold text-gray-900">
              You are {onDuty ? 'On duty' : 'Off duty'}
            </p>
            <p className="text-xs text-gray-600">
              {onDuty
                ? 'Customers can book new appointments with you.'
                : 'New bookings are paused. Existing ones are unaffected.'}
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold text-gray-500 hidden sm:inline">
          Toggle in Schedule tab →
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <PanelCard
          title="Today's appointments"
          right={
            <Badge color="emerald">
              <Clock className="w-3 h-3" /> {visible.length} today
            </Badge>
          }
        >
          <ul className="divide-y divide-gray-100">
            {visible.map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-3">
                <span className="text-sm font-mono font-bold text-brand-600 w-14">{a.time}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">
                    {a.pet} <span className="text-gray-500 font-normal">· {a.owner}</span>
                  </p>
                  <p className="text-xs text-gray-500">{a.reason}</p>
                </div>
                {a.status === 'Pending' ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onAccept(a.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 ring-1 ring-emerald-200 px-2 py-1 rounded-lg"
                    >
                      <Check className="w-3.5 h-3.5" /> Accept
                    </button>
                    <button
                      onClick={() => onReject(a.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 ring-1 ring-rose-200 px-2 py-1 rounded-lg"
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                ) : (
                  <Badge color="emerald">{a.status}</Badge>
                )}
              </li>
            ))}
            {visible.length === 0 && (
              <li className="text-sm text-gray-500 py-6 text-center">
                No appointments — enjoy the breather.
              </li>
            )}
          </ul>
        </PanelCard>

        <PanelCard title="Upcoming vaccinations">
          <ul className="space-y-2">
            {vaccinationsDue.slice(0, 4).map((v, i) => (
              <li
                key={i}
                className="flex items-center gap-3 p-3 bg-blue-50/40 border border-blue-100 rounded-xl"
              >
                <span className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 grid place-items-center flex-shrink-0">
                  <Syringe className="w-4 h-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900">
                    {v.vaccine} — {v.pet}
                  </p>
                  <p className="text-xs text-gray-500">
                    {v.owner} · {v.due}
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  Schedule
                </Button>
              </li>
            ))}
          </ul>
        </PanelCard>
      </div>
    </div>
  );
}

interface SchedulePanelProps {
  onDuty: boolean;
  setOnDuty: (v: boolean) => void;
  schedule: Record<WeekDay, string[]>;
  setSchedule: React.Dispatch<React.SetStateAction<Record<WeekDay, string[]>>>;
  appointments: Appointment[];
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
}

function SchedulePanel({
  onDuty,
  setOnDuty,
  schedule,
  setSchedule,
  appointments,
  onAccept,
  onReject,
}: SchedulePanelProps) {
  const [editingDay, setEditingDay] = useState<WeekDay | null>(null);
  const [draft, setDraft] = useState('');

  const startEdit = (day: WeekDay) => {
    setEditingDay(day);
    setDraft(schedule[day].join(', '));
  };

  const saveEdit = () => {
    if (!editingDay) return;
    const slots = draft
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setSchedule((prev) => ({ ...prev, [editingDay]: slots }));
    setEditingDay(null);
    setDraft('');
  };

  const clearDay = (day: WeekDay) =>
    setSchedule((prev) => ({ ...prev, [day]: [] }));

  const pending = appointments.filter((a) => a.status === 'Pending');
  const rejected = appointments.filter((a) => a.status === 'Rejected');

  return (
    <div className="space-y-6">
      {/* Duty toggle */}
      <div
        className={cn(
          'rounded-2xl border p-5 flex items-center justify-between gap-4',
          onDuty
            ? 'bg-emerald-50/60 border-emerald-200'
            : 'bg-gray-100 border-gray-200',
        )}
      >
        <div className="flex items-center gap-4">
          <span
            className={cn(
              'w-12 h-12 rounded-2xl grid place-items-center text-white',
              onDuty ? 'bg-emerald-500' : 'bg-gray-400',
            )}
          >
            <Power className="w-6 h-6" />
          </span>
          <div>
            <p className="font-display font-bold text-lg text-gray-900">
              {onDuty ? 'On duty' : 'Off duty'}
            </p>
            <p className="text-sm text-gray-600">
              {onDuty
                ? 'You appear available to customers. New bookings will land in your queue.'
                : 'You are hidden from booking. Existing appointments are unaffected.'}
            </p>
          </div>
        </div>
        <button
          onClick={() => setOnDuty(!onDuty)}
          className={cn(
            'relative inline-flex h-7 w-14 items-center rounded-full transition-colors flex-shrink-0',
            onDuty ? 'bg-emerald-500' : 'bg-gray-300',
          )}
          aria-label={onDuty ? 'Go off duty' : 'Go on duty'}
        >
          <span
            className={cn(
              'inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform',
              onDuty ? 'translate-x-8' : 'translate-x-1',
            )}
          />
        </button>
      </div>

      {/* Weekly schedule editor */}
      <PanelCard
        title="My weekly schedule"
        right={
          <span className="text-xs text-gray-500">
            Click <span className="font-semibold">Edit</span> on any day to change slots
          </span>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-50 text-gray-700 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-4 py-2.5 text-left font-semibold w-20">Day</th>
                <th className="px-4 py-2.5 text-left font-semibold">Slots</th>
                <th className="px-4 py-2.5 text-right font-semibold w-44">Action</th>
              </tr>
            </thead>
            <tbody>
              {days.map((d) => {
                const slots = schedule[d];
                const isEditing = editingDay === d;
                return (
                  <tr key={d} className="border-t border-gray-100 hover:bg-gray-50/40">
                    <td className="px-4 py-3 font-semibold text-gray-900 align-top">{d}</td>
                    <td className="px-4 py-3 align-top">
                      {isEditing ? (
                        <div className="flex flex-col gap-2">
                          <Input
                            autoFocus
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            placeholder="09:00, 10:30, 14:00"
                          />
                          <p className="text-[11px] text-gray-500">
                            Comma-separated times. Leave empty to mark the day closed.
                          </p>
                        </div>
                      ) : slots.length === 0 ? (
                        <span className="text-gray-400">Closed</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {slots.map((s) => (
                            <span
                              key={s}
                              className="inline-flex items-center text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 ring-1 ring-emerald-200 px-2 py-0.5 rounded-md"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right align-top">
                      {isEditing ? (
                        <div className="flex justify-end gap-1.5">
                          <Button size="sm" onClick={saveEdit}>
                            <Check className="w-4 h-4" /> Save
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setEditingDay(null)}
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <div className="flex justify-end gap-1.5">
                          <Button size="sm" variant="outline" onClick={() => startEdit(d)}>
                            Edit
                          </Button>
                          {slots.length > 0 && (
                            <button
                              onClick={() => clearDay(d)}
                              className="text-xs font-semibold text-gray-500 hover:text-rose-700 px-2"
                              title="Mark day closed"
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </PanelCard>

      {/* Appointment requests */}
      <PanelCard
        title="Appointment requests"
        right={
          <Badge color={pending.length ? 'orange' : 'gray'}>
            {pending.length} pending
          </Badge>
        }
      >
        {pending.length === 0 ? (
          <p className="text-sm text-gray-500 py-4 text-center">
            No pending requests right now.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {pending.map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-3">
                <span className="text-sm font-mono font-bold text-brand-600 w-14">{a.time}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-900">
                    {a.pet} <span className="text-gray-500 font-normal">· {a.owner}</span>
                  </p>
                  <p className="text-xs text-gray-500">{a.reason}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onAccept(a.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 ring-1 ring-emerald-200 px-2.5 py-1.5 rounded-lg"
                  >
                    <Check className="w-3.5 h-3.5" /> Accept
                  </button>
                  <button
                    onClick={() => onReject(a.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 ring-1 ring-rose-200 px-2.5 py-1.5 rounded-lg"
                  >
                    <X className="w-3.5 h-3.5" /> Reject
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {rejected.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs uppercase tracking-wide text-gray-500 font-bold mb-2">
              Recently rejected
            </p>
            <ul className="space-y-1.5">
              {rejected.map((a) => (
                <li
                  key={a.id}
                  className="flex items-center justify-between text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-lg"
                >
                  <span>
                    <span className="font-mono font-semibold">{a.time}</span> · {a.pet} ({a.owner})
                  </span>
                  <button
                    onClick={() => onAccept(a.id)}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold inline-flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Undo
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </PanelCard>
    </div>
  );
}

function RecordsPanel() {
  return (
    <PanelCard
      title="Recent medical records"
      right={
        <Button size="sm">
          <FileText className="w-4 h-4" /> New record
        </Button>
      }
    >
      <ul className="space-y-3">
        {medicalRecords.map((r) => (
          <li
            key={r.id}
            className="p-4 bg-gray-50 rounded-xl hover:bg-brand-50/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-3 mb-1">
              <div>
                <p className="font-semibold text-gray-900">
                  {r.petName} <span className="text-gray-500 font-normal">· {r.species}</span>
                </p>
                <p className="text-xs text-gray-500">
                  Owner: {r.ownerName} · {r.date} · ID {r.id}
                </p>
              </div>
              <Badge
                color={
                  r.visitType === 'Emergency'
                    ? 'red'
                    : r.visitType === 'Surgery'
                      ? 'orange'
                      : r.visitType === 'Vaccination'
                        ? 'blue'
                        : 'emerald'
                }
              >
                {r.visitType}
              </Badge>
            </div>
            <p className="text-sm text-gray-700 mt-2">
              <strong>Diagnosis:</strong> {r.diagnosis}
            </p>
            <p className="text-sm text-gray-700 mt-1">
              <strong>Treatment:</strong> {r.treatment}
            </p>
            {r.prescription && (
              <ul className="text-sm text-gray-700 mt-2 ml-5 list-disc">
                {r.prescription.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            )}
            {r.nextVisit && (
              <p className="text-xs text-brand-600 font-semibold mt-2">
                Next visit: {r.nextVisit}
              </p>
            )}
          </li>
        ))}
      </ul>
    </PanelCard>
  );
}

function VaccinationsPanel() {
  return (
    <PanelCard
      title="Vaccination tracker"
      right={
        <Button size="sm">
          <Syringe className="w-4 h-4" /> Record vaccination
        </Button>
      }
    >
      <table className="w-full text-sm">
        <thead className="text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
          <tr>
            <th className="text-left py-2.5 font-semibold">Pet</th>
            <th className="text-left py-2.5 font-semibold">Owner</th>
            <th className="text-left py-2.5 font-semibold">Vaccine</th>
            <th className="text-left py-2.5 font-semibold">Status</th>
            <th className="text-right py-2.5 font-semibold">Action</th>
          </tr>
        </thead>
        <tbody>
          {vaccinationsDue.map((v, i) => (
            <tr key={i} className="border-b border-gray-50">
              <td className="py-3 font-semibold">{v.pet}</td>
              <td className="py-3 text-gray-600">{v.owner}</td>
              <td className="py-3">{v.vaccine}</td>
              <td className="py-3">
                <Badge color={i === 0 ? 'red' : i === 1 ? 'orange' : 'blue'}>{v.due}</Badge>
              </td>
              <td className="py-3 text-right">
                <Button size="sm" variant="outline">
                  Remind <ChevronRight className="w-3.5 h-3.5" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </PanelCard>
  );
}

function PrescriptionsPanel() {
  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-6">
      <PanelCard
        title="Recent prescriptions"
        right={
          <Button size="sm" variant="outline">
            View all
          </Button>
        }
      >
        <ul className="space-y-3">
          {medicalRecords
            .filter((r) => r.prescription && r.prescription.length > 0)
            .map((r) => (
              <li
                key={r.id}
                className="p-4 bg-gray-50 rounded-xl"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">{r.petName}</p>
                    <p className="text-xs text-gray-500">
                      {r.date} · {r.ownerName}
                    </p>
                  </div>
                  <Pill className="w-5 h-5 text-rose-500" />
                </div>
                <ul className="text-sm text-gray-700 space-y-1 mt-2">
                  {r.prescription!.map((p, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-rose-500">•</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
        </ul>
      </PanelCard>

      <PanelCard title="New prescription">
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          <div>
            <Label htmlFor="rx-pet">Patient (pet)</Label>
            <Input id="rx-pet" placeholder="Buddy" />
          </div>
          <div>
            <Label htmlFor="rx-drug">Medication</Label>
            <Input id="rx-drug" placeholder="Cetirizine 10 mg" />
          </div>
          <div>
            <Label htmlFor="rx-dose">Dosage & duration</Label>
            <Input id="rx-dose" placeholder="1 tab daily for 14 days" />
          </div>
          <div>
            <Label htmlFor="rx-notes">Notes</Label>
            <TextArea id="rx-notes" placeholder="Take with food…" />
          </div>
          <Button type="submit" className="w-full">
            <Pill className="w-4 h-4" /> Issue prescription
          </Button>
        </form>
      </PanelCard>
    </div>
  );
}

function ProfilePanel() {
  const me = vets[0];
  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-6">
      <PanelCard
        title="Edit my profile"
        right={
          <Button size="sm">
            <UserCog className="w-4 h-4" /> Save changes
          </Button>
        }
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="p-name">Name</Label>
            <Input id="p-name" defaultValue={me.name} />
          </div>
          <div>
            <Label htmlFor="p-spec">Specialty</Label>
            <Input id="p-spec" defaultValue={me.specialty} />
          </div>
          <div>
            <Label htmlFor="p-exp">Experience</Label>
            <Input id="p-exp" defaultValue={me.experience} />
          </div>
          <div>
            <Label htmlFor="p-fee">Consultation fee (₹)</Label>
            <Input id="p-fee" defaultValue={String(me.consultationFee)} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="p-bio">Bio</Label>
            <TextArea id="p-bio" defaultValue={me.bio[0]} className="min-h-[120px]" />
          </div>
        </div>
      </PanelCard>

      <PanelCard title="At a glance">
        <div className="text-center mb-4">
          <img
            src={me.image}
            alt={me.name}
            className="w-24 h-24 rounded-2xl mx-auto object-cover mb-3"
          />
          <p className="font-display font-bold">{me.name}</p>
          <p className="text-xs text-gray-500">{me.subtitle}</p>
        </div>
        <dl className="text-xs space-y-2">
          <ProfileRow label="License" value={me.license} />
          <ProfileRow label="Clinic" value={me.clinic.name} />
          <ProfileRow label="Fee" value={formatINR(me.consultationFee)} />
          <ProfileRow label="Patients helped" value={me.patientsHelped.toLocaleString('en-IN')} />
        </dl>
        <Button variant="outline" size="sm" className="w-full mt-4">
          <Stethoscope className="w-4 h-4" /> View public profile
        </Button>
      </PanelCard>
    </div>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-gray-100 last:border-0">
      <dt className="text-gray-500">{label}</dt>
      <dd className="font-semibold text-gray-900 text-right">{value}</dd>
    </div>
  );
}
