import { Link, useNavigate } from 'react-router-dom';
import { PawPrint, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label } from '@/components/ui/Input';

export function Register() {
  const navigate = useNavigate();
  return (
    <div className="container-pad py-14">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <span className="inline-grid place-items-center w-14 h-14 rounded-2xl bg-brand-500 text-white mb-4">
            <PawPrint className="w-7 h-7" />
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Join PetVerse</h1>
          <p className="text-gray-600">Create an account to start your pet care journey.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate('/dashboard');
          }}
          className="bg-white rounded-3xl shadow-soft border border-gray-100 p-8"
        >
          <div className="mb-4">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" required placeholder="Your name" />
          </div>
          <div className="mb-4">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" required placeholder="you@example.com" />
          </div>
          <div className="mb-4">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" required placeholder="+91 …" />
          </div>
          <div className="mb-6">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required placeholder="Min 8 characters" />
          </div>
          <Button type="submit" size="lg" className="w-full">
            Create Account <ArrowRight className="w-4 h-4" />
          </Button>
          <p className="text-xs text-gray-500 mt-4 text-center">
            By signing up you agree to our Terms & Privacy Policy.
          </p>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
