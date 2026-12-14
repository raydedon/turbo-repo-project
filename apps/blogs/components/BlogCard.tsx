import Link from "next/link";
import type { Post } from "../lib/types";

interface Props {
  post: Post;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogCard({ post }: Props) {
  return (
    <Link href={`/${post.id}`} className="text-inherit no-underline">
      <article
        className="flex h-full cursor-pointer flex-col gap-3 rounded-xl border border-card-border bg-card p-5 transition-[border-color]"
      >
        <time className="text-xs text-muted">
          {formatDate(post.publishedAt)}
        </time>
        <h2
          className="line-clamp-2 text-base font-semibold leading-snug"
        >
          {post.title}
        </h2>
        <p
          className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted"
        >
          {post.body}
        </p>
        <div
          className="mt-auto flex items-center justify-between"
        >
          <span className="text-[0.8rem] text-accent">Read more →</span>
          {post.author && (
            <div className="flex items-center gap-1.5">
              <div
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-[0.65rem] font-bold text-white"
              >
                {post.author.name.charAt(0).toUpperCase()}
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold leading-tight">
                  {post.author.name}
                </p>
                <p className="text-[0.65rem] leading-tight text-muted">
                  @{post.author.username}
                </p>
              </div>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
