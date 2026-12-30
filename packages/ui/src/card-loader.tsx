function Bar({ className }: { className: string }) {
  return <div className={`rounded bg-border ${className}`} />;
}

export function CardLoader({ compact = false }: { compact?: boolean }) {
  if (compact) {
    // roughly 120px tall
    return (
      <div
        className="flex animate-pulse flex-col gap-2.5 rounded-xl border border-card-border bg-card p-4 motion-reduce:animate-none"
        aria-hidden="true"
      >
        <div className="flex items-center gap-1.5">
          <div className="size-6 shrink-0 rounded-full bg-border" />
          <Bar className="h-3 w-28" />
        </div>
        <Bar className="h-3 w-full" />
        <Bar className="h-3 w-full" />
        <Bar className="h-3 w-2/3" />
      </div>
    );
  }

  return (
    <div
      className="flex h-full animate-pulse flex-col gap-3 rounded-xl border border-card-border bg-card p-5 motion-reduce:animate-none"
      aria-hidden="true"
    >
      {/* date */}
      <Bar className="h-3 w-24" />
      {/* title */}
      <div className="flex flex-col gap-2">
        <Bar className="h-4 w-full" />
        <Bar className="h-4 w-2/3" />
      </div>
      {/* body */}
      <div className="flex flex-1 flex-col gap-2">
        <Bar className="h-3.5 w-full" />
        <Bar className="h-3.5 w-full" />
        <Bar className="h-3.5 w-4/5" />
      </div>
      {/* link and author */}
      <div className="mt-auto flex items-center justify-between">
        <Bar className="h-3 w-20" />
        <div className="flex items-center gap-1.5">
          <div className="size-6 shrink-0 rounded-full bg-border" />
          <div className="flex flex-col items-end gap-1">
            <Bar className="h-3 w-20" />
            <Bar className="h-2.5 w-14" />
          </div>
        </div>
      </div>
    </div>
  );
}
