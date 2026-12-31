import { Suspense } from 'react';
import { BlogsSectionSkeleton } from '@repo/ui/blogs-section-skeleton';
import BlogsSection from '../components/BlogsSection';

interface IBlogListPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogListPage({
  searchParams,
}: IBlogListPageProps) {
  const { page } = await searchParams;
  const parsed = page ? parseInt(page, 10) : 1;
  const currentPage = Number.isNaN(parsed) || parsed < 1 ? 1 : parsed;

  // The key gives each page its own boundary, so the skeleton shows again
  // when only ?page= changes (loading.tsx does not)
  return (
    <Suspense key={currentPage} fallback={<BlogsSectionSkeleton />}>
      <BlogsSection page={currentPage} />
    </Suspense>
  );
}
