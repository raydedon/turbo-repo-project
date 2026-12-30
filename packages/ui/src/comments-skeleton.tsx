import { CardLoader } from "./card-loader";

export function CommentsSkeleton() {
  return (
    <section role="status">
      <span className="sr-only">Loading comments…</span>
      <h2 className="mb-5 flex items-center gap-2 border-b-2 border-border pb-3 text-lg font-semibold">
        Comments
      </h2>
      <div className="flex flex-col gap-4">
        {Array.from({ length: 3 }, (_, i) => (
          <CardLoader key={i} compact />
        ))}
      </div>
    </section>
  );
}
