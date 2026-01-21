'use client';

import { Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useDeleteArticle } from '@/hooks';
import { Article } from '@/types';

interface ArticleDeleteDialogProps {
  article: Article;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted?: () => void;
}

export function ArticleDeleteDialog({
  article,
  open,
  onOpenChange,
  onDeleted,
}: ArticleDeleteDialogProps) {
  const deleteArticle = useDeleteArticle();

  const handleDelete = async () => {
    try {
      await deleteArticle.mutateAsync(article.id);
      onOpenChange(false);
      onDeleted?.();
    } catch (error) {
      // エラーはミューテーションで処理される
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>記事を削除しますか？</AlertDialogTitle>
          <AlertDialogDescription>
            「{article.title}」を削除します。この操作は取り消せません。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>キャンセル</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleteArticle.isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {deleteArticle.isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            削除
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
