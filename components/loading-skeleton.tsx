export function LoadingSkeleton() {
  return (
    <div className="glass-panel animate-pulse rounded-[1.75rem] p-5">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-muted" />
        <div className="space-y-2">
          <div className="h-3 w-24 rounded bg-muted" />
          <div className="h-3 w-16 rounded bg-muted" />
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <div className="h-7 w-4/5 rounded bg-muted" />
        <div className="h-4 w-full rounded bg-muted" />
        <div className="h-4 w-3/4 rounded bg-muted" />
      </div>
      <div className="mt-5 aspect-[16/10] rounded-3xl bg-muted" />
    </div>
  );
}
