'use client';

import { Button } from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass-card max-w-md w-full p-8 text-center space-y-4">
        <h2 className="text-2xl font-bold text-accent">Something went wrong!</h2>
        <p className="text-text-secondary">{error.message}</p>
        <Button onClick={reset} variant="primary" className="w-full">
          Try again
        </Button>
      </div>
    </div>
  );
}
