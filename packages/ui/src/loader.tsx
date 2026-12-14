export function Loader({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-4 px-4 py-12" role="status">
      <div
        className="size-10 animate-spin rounded-full border-[3px] border-border border-t-accent motion-reduce:[animation-duration:2.4s]"
        aria-hidden="true"
      />
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}
