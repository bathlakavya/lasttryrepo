export default function Loading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-charcoal text-ivory">
      <div className="h-px w-24 bg-gold animate-pulse mb-4" />
      <p className="text-[10px] uppercase tracking-[0.32em] text-ivory-dim">
        Loading Studio
      </p>
    </div>
  );
}
