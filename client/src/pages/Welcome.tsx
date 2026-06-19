import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  ClipboardList,
  Briefcase,
  Stethoscope,
  User as UserIcon,
  PawPrint,
  LockKeyhole,
  AtSign,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowRight,
  Loader2,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label } from '@/components/ui/Input';
import { useAuth, ROLE_LABELS, ROLE_HOME } from '@/store/authStore';
import type { UserRole } from '@/types';
import { cn } from '@/lib/utils';

type Mode = 'signin' | 'signup';

const roles: UserRole[] = [
  'super-admin',
  'store-manager',
  'employee',
  'veterinarian',
  'customer',
];

const roleIcons: Record<UserRole, LucideIcon> = {
  'super-admin': ShieldCheck,
  'store-manager': ClipboardList,
  employee: Briefcase,
  veterinarian: Stethoscope,
  customer: UserIcon,
};

const roleAccent: Record<UserRole, string> = {
  'super-admin': 'from-rose-500 to-pink-500',
  'store-manager': 'from-blue-500 to-indigo-500',
  employee: 'from-amber-500 to-orange-500',
  veterinarian: 'from-emerald-500 to-teal-500',
  customer: 'from-brand-500 to-amber-500',
};

const roleBlurb: Record<UserRole, string> = {
  'super-admin': 'Full platform control — users, billing, settings, audit log.',
  'store-manager': 'Run the branch — inventory, orders, staff, adoption approvals.',
  employee: 'Stock counts, packing & shipping, grooming intake.',
  veterinarian: 'Consultations, medical records, prescriptions, vaccinations.',
  customer: 'Shop, adopt, book grooming or vet visits, track orders.',
};

export function Welcome() {
  const navigate = useNavigate();
  const signInWithEmail = useAuth((s) => s.signInWithEmail);
  const signUpWithEmail = useAuth((s) => s.signUpWithEmail);

  const [mode, setMode] = useState<Mode>('signin');
  const [picked, setPicked] = useState<UserRole>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email.trim() || password.length < 6) {
      setError('Enter a valid email and a password of at least 6 characters.');
      return;
    }

    setBusy(true);
    const result =
      mode === 'signin'
        ? await signInWithEmail(email.trim(), password)
        : await signUpWithEmail(email.trim(), password, picked);
    setBusy(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    const dest = ROLE_HOME[useAuth.getState().role];
    navigate(dest);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-brand-50/50 grid lg:grid-cols-[1.05fr_1fr]">
      {/* Left — brand panel */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-brand-900/70 text-white flex-col justify-between p-12">
        <div>
          <div className="flex items-center gap-2 text-xl font-display font-bold">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-brand-500 text-white">
              <PawPrint className="w-5 h-5" />
            </span>
            PetVerse
          </div>
        </div>

        <div className="relative">
          <h1 className="font-display text-4xl xl:text-5xl font-extrabold leading-tight mb-4">
            One platform —
            <br />
            every paw.
          </h1>
          <p className="text-white/75 text-lg max-w-md leading-relaxed">
            Real accounts now powered by Supabase. Pick a role when you sign up
            and you'll land in the matching portal every time.
          </p>

          <ul className="mt-8 space-y-2.5 text-sm text-white/80">
            {[
              'Email + password sign-in via Supabase Auth',
              'Role saved to your account (Customer, Vet, Manager…)',
              'Switch viewing role anytime from the bottom-left widget',
            ].map((line) => (
              <li key={line} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 flex-shrink-0" />
                {line}
              </li>
            ))}
          </ul>
        </div>

        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-brand-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />

        <p className="text-xs text-white/40 relative">
          © {new Date().getFullYear()} PetVerse
        </p>
      </div>

      {/* Right — form panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-6">
            <span className="grid place-items-center w-9 h-9 rounded-xl bg-brand-500 text-white">
              <PawPrint className="w-5 h-5" />
            </span>
            <span className="text-lg font-display font-bold text-gray-900">PetVerse</span>
          </div>

          {/* Mode tabs */}
          <div className="inline-flex p-1 bg-gray-100 rounded-full mb-4">
            <ModeTab active={mode === 'signin'} onClick={() => setMode('signin')}>
              Sign in
            </ModeTab>
            <ModeTab active={mode === 'signup'} onClick={() => setMode('signup')}>
              Create account
            </ModeTab>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-gray-900">
            {mode === 'signin' ? 'Welcome back' : 'Choose your role'}
          </h2>
          <p className="text-sm text-gray-600 mt-1.5">
            {mode === 'signin'
              ? 'Sign in with your PetVerse account.'
              : "Pick how you'll use PetVerse — we'll save it to your account."}
          </p>

          {/* Role list only shown during signup */}
          {mode === 'signup' && (
            <ul className="mt-5 space-y-2">
              {roles.map((r) => {
                const Icon = roleIcons[r];
                const isPicked = r === picked;
                return (
                  <li key={r}>
                    <button
                      type="button"
                      onClick={() => setPicked(r)}
                      className={cn(
                        'w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border bg-white text-left transition-all',
                        isPicked
                          ? 'border-brand-500 ring-2 ring-brand-100 shadow-soft'
                          : 'border-gray-200 hover:border-gray-300',
                      )}
                    >
                      <span
                        className={cn(
                          'grid place-items-center w-10 h-10 rounded-xl text-white bg-gradient-to-br flex-shrink-0',
                          roleAccent[r],
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900">
                          {ROLE_LABELS[r]}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{roleBlurb[r]}</p>
                      </div>
                      <span
                        className={cn(
                          'w-4 h-4 rounded-full border-2 flex-shrink-0',
                          isPicked
                            ? 'border-brand-500 bg-brand-500'
                            : 'border-gray-300 bg-white',
                        )}
                      >
                        {isPicked && (
                          <CheckCircle2 className="w-full h-full text-white -m-0.5" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div>
              <Label htmlFor="welcome-email">Email</Label>
              <div className="relative">
                <AtSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  id="welcome-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="!pl-9"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="welcome-pass">Password</Label>
              <div className="relative">
                <LockKeyhole className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  id="welcome-pass"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'signup' ? 'Pick a strong password' : 'Your password'}
                  className="!pl-9 !pr-10"
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-1"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-rose-700 bg-rose-50 ring-1 ring-rose-200 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              className="w-full !h-11 mt-1"
              disabled={busy}
            >
              {busy ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {mode === 'signin' ? 'Signing in…' : 'Creating account…'}
                </>
              ) : (
                <>
                  {mode === 'signin'
                    ? 'Sign in'
                    : `Sign up as ${ROLE_LABELS[picked]}`}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </>
              )}
            </Button>

            <p className="text-xs text-center text-gray-500">
              Auth powered by Supabase · Email confirmation may be required depending on
              your project settings.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

function ModeTab({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'px-4 py-1.5 text-sm font-semibold rounded-full transition-colors',
        active ? 'bg-white text-gray-900 shadow-soft' : 'text-gray-600 hover:text-gray-900',
      )}
    >
      {children}
    </button>
  );
}
