"use client";

export default function ProfileError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div role="alert">
      <p className="mb-4 text-sm text-muted">Could not load this profile.</p>
      <button
        onClick={() => unstable_retry()}
        className="cursor-pointer rounded-md border border-border px-4 py-2 text-sm"
      >
        Try again
      </button>
    </div>
  );
}
