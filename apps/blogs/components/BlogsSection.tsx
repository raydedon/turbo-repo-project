import { cacheLife } from 'next/cache';
import Link from 'next/link';
import { getPosts } from '../lib/api';
import type { Post } from '../lib/types';
import BlogCard from './BlogCard';
import LinkPendingIndicator from './LinkPendingIndicator';

const PER_PAGE = 6;

interface IBlogsSectionProps {
  page: number;
}

export default async function BlogsSection({ page }: IBlogsSectionProps) {
  'use cache: remote';
  cacheLife('minutes');

  const { posts, total } = await getPosts(page, PER_PAGE);
  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div className="flex flex-col flex-wrap items-start justify-center gap-8">
      <div className="mb-8">
        <h1 className="text-[1.75rem] font-bold">Blog Posts</h1>
        <p className="mt-1 text-muted">
          {total} posts · sorted chronologically
        </p>
      </div>

      <div className="mb-10 grid grid-cols-[repeat(auto-fill,minmax(min(240px,100%),1fr))] sm:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
        {posts.map((post: Post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 self-end">
          {page > 1 && <PageLink href={`/?page=${page - 1}`}>← Prev</PageLink>}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <PageLink key={p} href={`/?page=${p}`} active={p === page}>
              {p}
            </PageLink>
          ))}
          {page < totalPages && (
            <PageLink href={`/?page=${page + 1}`}>Next →</PageLink>
          )}
        </div>
      )}
    </div>
  );
}

function PageLink({
  href,
  children,
  active,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`relative rounded-md border border-border px-4 py-2 text-sm ${
        active ? 'bg-accent font-semibold text-background' : 'text-foreground'
      }`}
      prefetch={false}
    >
      {children}
      <LinkPendingIndicator />
    </Link>
  );
}
