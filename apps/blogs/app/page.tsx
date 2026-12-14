import BlogsSection from "../components/BlogsSection";

interface IBlogListPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogListPage({
  searchParams,
}: IBlogListPageProps) {
  const { page } = await searchParams;
  const parsed = page ? parseInt(page, 10) : 1;
  return <BlogsSection page={Number.isNaN(parsed) || parsed < 1 ? 1 : parsed} />;
}
