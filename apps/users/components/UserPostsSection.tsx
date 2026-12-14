import { gql } from "@apollo/client/core";
import { apolloClient } from "../lib/apollo-client";
import type { Post } from "../lib/types";

const GET_POSTS_BY_USER = gql`
  query GetPostsByUser($userId: ID!) {
    postsByUser(userId: $userId) {
      id
      title
      body
      publishedAt
    }
  }
`;

interface Data {
  postsByUser: Post[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export async function getPostsByUser(userId: number): Promise<Post[]> {
  const { data } = await apolloClient.query<Data>({
    query: GET_POSTS_BY_USER,
    variables: { userId },
    fetchPolicy: "no-cache",
  });

  return data?.postsByUser ?? [];
}

export default function UserPostsSection({ posts }: { posts: Post[] }) {
  return (
    <section className="mt-10">
      <h2 className="mb-5 border-b border-border pb-3 text-base font-semibold uppercase tracking-[0.08em] text-muted">
        Posts
      </h2>

      {posts.length === 0 ? (
        <p className="text-sm text-muted">No posts yet.</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
          {posts.map((post) => (
            <a
              key={post.id}
              href={`/${post.id}`}
              className="text-inherit no-underline"
            >
              <article className="flex h-full cursor-pointer flex-col gap-2 rounded-xl border border-border bg-card p-5">
                <time className="text-xs text-muted">
                  {formatDate(post.publishedAt)}
                </time>
                <h3 className="text-[0.9375rem] font-semibold capitalize leading-snug">
                  {post.title}
                </h3>
                <p className="line-clamp-2 text-[0.8125rem] leading-relaxed text-muted">
                  {post.body}
                </p>
              </article>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
