import Link from 'next/link';
import { Armchair } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-6">
      <Armchair size={48} strokeWidth={1} className="text-muted-foreground mb-8" />
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">404 — Page Not Found</p>
      <h1 className="font-serif text-5xl text-foreground mb-4">This room doesn't exist.</h1>
      <p className="text-muted-foreground font-light mb-10 max-w-sm">
        The page you're looking for may have been moved, renamed, or doesn't exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-sm text-sm font-medium tracking-wide hover:bg-primary/90 transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
