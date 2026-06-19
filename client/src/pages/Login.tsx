import { Link, useNavigate } from 'react-router-dom';
import { PawPrint, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label } from '@/components/ui/Input';

export function Login() {
  const navigate = useNavigate();
  return (
    <div className="container-pad py-14">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <span className="inline-grid place-items-center w-14 h-14 rounded-2xl bg-brand-500 text-white mb-4">
            <PawPrint className="w-7 h-7" />
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Welcome back</h1>
          <p className="text-gray-600">Sign in to access your pets, orders and bookings.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate('/dashboard');
          }}
          className="bg-white rounded-3xl shadow-soft border border-gray-100 p-8"
        >
          <div className="mb-4">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required placeholder="you@example.com" />
          </div>
          <div className="mb-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required placeholder="••••••••" />
          </div>
          <Link
            to="/forgot-password"
            className="block text-right text-sm font-semibold text-brand-600 hover:underline mb-6"
          >
            Forgot password?
          </Link>
          <Button type="submit" size="lg" className="w-full">
            Sign In <ArrowRight className="w-4 h-4" />
          </Button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          New here?{' '}
          <Link to="/register" className="font-semibold text-brand-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
