import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center bg-charcoal">
      <p className="text-[10px] uppercase tracking-[0.35em] text-gold mb-4">404</p>
      <h1 className="font-serif text-5xl sm:text-6xl font-light text-ivory">
        This room does not exist.
      </h1>
      <p className="mt-4 max-w-md text-sm text-ivory-dim">
        The page you are looking for may have moved or been archived.
      </p>
      <Link
        href="/"
        className="mt-9 border border-gold px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-charcoal-deep transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
