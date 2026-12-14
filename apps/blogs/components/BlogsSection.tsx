import Link from "next/link";
import { gql } from "@apollo/client/core";
import { apolloClient } from "../lib/apollo-client";
import type { Post } from "../lib/types";
import BlogCard from "./BlogCard";

const PER_PAGE = 6;

const GET_POSTS = gql`
  query GetPosts($page: Int!, $perPage: Int!) {
    posts(page: $page, perPage: $perPage) {
      total
      page
      perPage
      posts {
        id
        userId
        title
        body
        publishedAt
        author {
          id
          name
          username
        }
      }
    }
  }
`;

interface PostsPage {
  posts: {
    total: number;
    page: number;
    perPage: number;
    posts: Post[];
  };
}

interface IBlogsSectionProps {
  page: number;
}

export default async function BlogsSection({ page }: IBlogsSectionProps) {
  let data: PostsPage | undefined;
  let failed = false;

  try {
    const result = await apolloClient.query<PostsPage>({
      query: GET_POSTS,
      variables: { page, perPage: PER_PAGE },
      fetchPolicy: "no-cache",
    });
    data = result.data;
  } catch {
    failed = true;
  }

  const total = data?.posts.total ?? 0;
  const posts = data?.posts.posts ?? [];
  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div className="flex flex-col flex-wrap items-start justify-center gap-8">
      <div className="mb-8">
        <h1 className="text-[1.75rem] font-bold">Blog Posts</h1>
        {!failed && (
          <p className="mt-1 text-muted">
            {total} posts · sorted chronologically
          </p>
        )}
      </div>

      {failed && <p className="text-sm text-muted">Failed to load posts.</p>}

      {!failed && (
        <>
          <div className="mb-10 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
            {posts.map((post: Post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 self-end">
              {page > 1 && (
                <PageLink href={`/?page=${page - 1}`}>← Prev</PageLink>
              )}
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
        </>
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
      className={`rounded-md border border-border px-4 py-2 text-sm ${
        active ? "bg-accent font-semibold text-white" : "text-foreground"
      }`}
    >
      {children}
    </Link>
  );
}
