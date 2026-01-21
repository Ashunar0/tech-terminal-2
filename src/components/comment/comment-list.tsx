'use client';

import { CommentItem } from './comment-item';
import { Comment } from '@/types';
import { useDeleteComment } from '@/hooks';

interface CommentListProps {
  articleId: string;
  comments: Comment[];
}

export function CommentList({ articleId, comments }: CommentListProps) {
  const deleteComment = useDeleteComment();

  // 削除されていないコメントのみ表示
  const activeComments = comments.filter((c) => !c.deletedAt);

  if (activeComments.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-muted-foreground">
        コメントはまだありません
      </p>
    );
  }

  const handleDelete = (commentId: string) => {
    deleteComment.mutate({ articleId, commentId });
  };

  return (
    <div className="space-y-3">
      {activeComments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onDelete={() => handleDelete(comment.id)}
          isDeleting={deleteComment.isPending}
        />
      ))}
    </div>
  );
}
