import type { Comment as CommentType } from "../lib/types";

interface Props {
  comment: CommentType;
}

export default function Comment({ comment }: Props) {
  return (
    <div
      className="rounded-[0.625rem] border border-card-border bg-card px-5 py-4"
    >
      <div
        className="mb-2 flex flex-wrap items-start justify-between gap-1"
      >
        <span className="text-sm font-semibold">
          {comment.user?.username}
        </span>
        <a
          href={`/users/${comment.userId}`}
          className="text-xs text-muted"
        >
          {comment.user?.email}
        </a>
      </div>
      <p
        className="text-sm leading-relaxed text-muted"
      >
        {comment.body}
      </p>
    </div>
  );
}
