import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, ArrowLeft, MailCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label } from '@/components/ui/Input';

export function ForgotPassword() {
  const [sent, setSent] = useState(false);

  return (
    <div className="container-pad py-14">
      <div className="max-w-md mx-auto">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-brand-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to sign in
        </Link>

        <div className="text-center mb-8">
          <span className="inline-grid place-items-center w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 mb-4">
            <KeyRound className="w-7 h-7" />
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Forgot your password?
          </h1>
          <p className="text-gray-600">
            No worries — we'll email you a secure link to reset it.
          </p>
        </div>

        {sent ? (
          <div className="bg-white rounded-3xl shadow-soft border border-gray-100 p-8 text-center">
            <MailCheck className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h2 className="text-xl font-display font-semibold mb-1">Check your inbox</h2>
            <p className="text-sm text-gray-600 mb-5">
              If an account exists for that email, a reset link is on its way.
            </p>
            <Link to="/login">
              <Button variant="outline" className="w-full">
                Back to sign in
              </Button>
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="bg-white rounded-3xl shadow-soft border border-gray-100 p-8"
          >
            <div className="mb-5">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" type="email" required placeholder="you@example.com" />
            </div>
            <Button type="submit" size="lg" className="w-full">
              Send reset link
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
