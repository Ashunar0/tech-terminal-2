'use client';

import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Comment } from '@/types';
import { formatRelativeTime } from '@/lib/utils/date';

interface CommentItemProps {
  comment: Comment;
  onDelete?: () => void;
  isDeleting?: boolean;
}

export function CommentItem({
  comment,
  onDelete,
  isDeleting = false,
}: CommentItemProps) {
  return (
    <div className="rounded-lg border p-3">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-sm font-medium">{comment.authorName}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {formatRelativeTime(comment.createdAt)}
          </span>
          {onDelete && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground hover:text-destructive"
              onClick={onDelete}
              disabled={isDeleting}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>
      <p className="whitespace-pre-wrap text-sm">{comment.text}</p>
    </div>
  );
}
