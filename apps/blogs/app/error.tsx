"use client";

import { useEffect } from "react";

interface Props {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function ErrorPage({ error, unstable_retry }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center gap-4 px-4 py-12" role="alert">
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      <p className="text-sm text-muted">We couldn’t load this page.</p>
      <button
        type="button"
        onClick={() => unstable_retry()}
        className="cursor-pointer rounded-md border border-border px-4 py-2 text-sm"
      >
        Try again
      </button>
    </div>
  );
}
