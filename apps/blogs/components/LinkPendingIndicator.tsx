'use client';

import { useLinkStatus } from 'next/link';

// Must be rendered inside a <Link>. Always in the DOM so it never shifts layout.
export default function LinkPendingIndicator() {
  const { pending } = useLinkStatus();

  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 rounded-md bg-accent motion-safe:animate-pulse ${
        pending ? 'opacity-30' : 'hidden'
      }`}
    />
  );
}
