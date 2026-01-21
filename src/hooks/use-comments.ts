import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addComment, deleteComment } from '@/lib/firebase';
import { CommentFormData } from '@/types';
import { articleKeys } from './use-articles';
import { toast } from 'sonner';

/**
 * コメントを追加
 */
export function useAddComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      articleId,
      data,
    }: {
      articleId: string;
      data: CommentFormData;
    }) => addComment(articleId, data),
    onSuccess: (_, { articleId }) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.detail(articleId) });
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
      toast.success('コメントを追加しました');
    },
    onError: () => {
      toast.error('コメントの追加に失敗しました');
    },
  });
}

/**
 * コメントを削除
 */
export function useDeleteComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      articleId,
      commentId,
    }: {
      articleId: string;
      commentId: string;
    }) => deleteComment(articleId, commentId),
    onSuccess: (_, { articleId }) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.detail(articleId) });
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
      toast.success('コメントを削除しました');
    },
    onError: () => {
      toast.error('コメントの削除に失敗しました');
    },
  });
}
