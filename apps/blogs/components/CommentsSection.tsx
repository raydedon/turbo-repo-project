import { getCommentsByPostId } from "../lib/api";
import type { Comment } from "../lib/types";
import CommentCard from "./Comment";

interface Props {
  postId: number;
}

export default async function CommentsSection({ postId }: Props) {
  let comments: Comment[];

  try {
    comments = await getCommentsByPostId(postId);
  } catch {
    return <p className="text-[0.9rem] text-muted">Failed to load comments.</p>;
  }

  return (
    <section>
      <h2 className="mb-5 flex items-center gap-2 border-b-2 border-border pb-3 text-lg font-semibold">
        Comments
        <span className="rounded-full bg-tag px-2.5 py-0.5 text-xs font-semibold text-tag-foreground">
          {comments.length}
        </span>
      </h2>

      {comments.length === 0 ? (
        <p className="text-[0.9rem] text-muted">No comments yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {comments.map((comment: Comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>
      )}
    </section>
  );
}
