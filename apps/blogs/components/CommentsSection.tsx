"use client";

import { Loader } from "@repo/ui/loader";
import { gql } from "@apollo/client/core";
import { useQuery } from "@apollo/client/react";
import type { Comment } from "../lib/types";
import CommentCard from "./Comment";

const GET_COMMENTS = gql`
  query GetComments($postId: ID!) {
    comments(postId: $postId) {
      id
      userId
      body
      user {
        id
        name
        username
        email
      }
    }
  }
`;

interface QueryData {
  comments: Comment[];
}

interface Props {
  postId: number;
}

export default function CommentsSection({ postId }: Props) {
  const { data, loading, error } = useQuery<QueryData>(GET_COMMENTS, {
    variables: { postId: String(postId) },
  });

  if (loading) {
    return (
      <Loader label="Loading comments…" />
    );
  }

  if (error) {
    return (
      <p className="text-[0.9rem] text-muted">
        Failed to load comments.
      </p>
    );
  }

  const comments = data?.comments ?? [];

  return (
    <section>
      <h2
        className="mb-5 flex items-center gap-2 border-b-2 border-border pb-3 text-lg font-semibold"
      >
        Comments
        <span
          className="rounded-full bg-tag px-2.5 py-0.5 text-xs font-semibold text-tag-foreground"
        >
          {comments.length}
        </span>
      </h2>

      {comments.length === 0 ? (
        <p className="text-[0.9rem] text-muted">
          No comments yet.
        </p>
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
