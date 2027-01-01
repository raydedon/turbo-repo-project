import { CardLoader } from "./card-loader";

const BAR = "animate-pulse rounded bg-border motion-reduce:animate-none";

export function BlogsSectionSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div className="flex flex-col gap-8" role="status">
      <span className="sr-only">Loading blogs…</span>

      <div className="mb-8">
        <h1 className="text-[1.75rem] font-bold">Blog Posts</h1>
        {/* total posts line */}
        <div className="mt-1 flex h-6 items-center" aria-hidden="true">
          <div className={`h-4 w-60 ${BAR}`} />
        </div>
      </div>

      <div className="mb-10 grid grid-cols-[repeat(auto-fill,minmax(min(240px,100%),1fr))] sm:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
        {Array.from({ length: cards }, (_, i) => (
          <CardLoader key={i} />
        ))}
      </div>

      {/* pagination */}
      <div className="flex gap-2 self-end" aria-hidden="true">
        <div className={`h-[38px] w-10 ${BAR}`} />
        <div className={`h-[38px] w-10 ${BAR}`} />
        <div className={`h-[38px] w-24 ${BAR}`} />
      </div>
    </div>
  );
}
