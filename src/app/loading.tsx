export default function Loading() {
  return (
    <div className="container-wide flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="font-display text-[36px] text-foreground">NOIRÉ</span>
      <div className="mt-4 h-px w-28 animate-pulse bg-primary" />
      <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        Preparing your experience
      </p>
    </div>
  );
}
