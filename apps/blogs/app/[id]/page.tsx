import { Suspense } from "react";
import Link from "next/link";
import { CommentsSkeleton } from "@repo/ui/comments-skeleton";
import { notFound } from "next/navigation";
import { getPostById, getPosts } from "../../lib/api";
import CommentsSection from "../../components/CommentsSection";

export const revalidate = 3600;

export async function generateStaticParams() {
  const { posts } = await getPosts(1, 100);
  return posts.map((post) => ({ id: String(post.id) }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PostDetailPage({ params }: Props) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const post = await getPostById(Number(id));

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.publishedAt,
    author: post.author && { "@type": "Person", name: post.author.name },
  };

  return (
    <div className="mx-auto max-w-[760px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Escape "<" so post text cannot close the script tag
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Back link */}
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted no-underline"
      >
        ← Back to Posts
      </Link>

      {/* Post */}
      <article className="mb-12">
        <time className="text-[0.8rem] text-muted">
          {formatDate(post.publishedAt)}
        </time>
        <h1 className="mt-2 mb-6 text-[1.75rem] font-bold capitalize leading-[1.3]">
          {post.title}
        </h1>
        <div className="whitespace-pre-line border-t border-border pt-6 leading-[1.8] text-foreground">
          {post.body}
        </div>
      </article>

      {/* Comments */}
      <Suspense fallback={<CommentsSkeleton />}>
        <CommentsSection postId={Number(id)} />
      </Suspense>
    </div>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
