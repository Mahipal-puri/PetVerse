import { Link } from 'react-router-dom';
import { PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function NotFound() {
  return (
    <div className="container-pad py-24 text-center">
      <div className="inline-grid place-items-center w-20 h-20 rounded-3xl bg-brand-50 text-brand-500 mb-6">
        <PawPrint className="w-10 h-10" />
      </div>
      <h1 className="text-6xl font-extrabold text-gray-900 mb-2">404</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
        Looks like this page wandered off chasing a squirrel. Let's get you back to safety.
      </p>
      <Link to="/">
        <Button size="lg">Back to home</Button>
      </Link>
    </div>
  );
}
