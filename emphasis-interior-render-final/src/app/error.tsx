"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-6 text-center bg-charcoal">
      <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
        Unexpected Error
      </p>
      <h1 className="font-serif text-4xl font-light text-ivory">
        Something interrupted this view.
      </h1>
      <p className="mt-3 max-w-md text-sm text-ivory-dim">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 border border-gold px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-gold hover:bg-gold hover:text-charcoal-deep transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}
