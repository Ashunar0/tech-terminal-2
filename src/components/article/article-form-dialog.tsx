'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArticleForm } from './article-form';
import { ArticleFormValues } from '@/lib/validations/article';
import { Article } from '@/types';
import { useCreateArticle, useUpdateArticle } from '@/hooks';

interface ArticleFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  article?: Article;
}

export function ArticleFormDialog({
  open,
  onOpenChange,
  article,
}: ArticleFormDialogProps) {
  const createArticle = useCreateArticle();
  const updateArticle = useUpdateArticle();

  const handleSubmit = async (data: ArticleFormValues) => {
    try {
      if (article) {
        await updateArticle.mutateAsync({ id: article.id, data });
      } else {
        await createArticle.mutateAsync({ data });
      }
      onOpenChange(false);
    } catch (error) {
      // エラーはミューテーションで処理される
    }
  };

  const isSubmitting = createArticle.isPending || updateArticle.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-lg p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>{article ? '記事を編集' : '記事を追加'}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[calc(90vh-80px)]">
          <div className="p-6 pt-4">
            <ArticleForm
              article={article}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
            />
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
