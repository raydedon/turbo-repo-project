"use client";

export default function PostError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div role="alert">
      <p className="mb-4 text-sm text-muted">Could not load this post.</p>
      <button
        onClick={() => unstable_retry()}
        className="cursor-pointer rounded-md border border-border px-4 py-2 text-sm"
      >
        Try again
      </button>
    </div>
  );
}
