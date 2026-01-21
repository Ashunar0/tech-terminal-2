'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Pencil, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CommentList, CommentForm } from '@/components/comment';
import { ArticleFormDialog } from './article-form-dialog';
import { ArticleDeleteDialog } from './article-delete-dialog';
import { Article } from '@/types';
import { useTags, useCourses } from '@/hooks';
import { formatRelativeTime } from '@/lib/utils/date';

interface ArticleDetailDialogProps {
  article: Article | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ArticleDetailDialog({
  article,
  open,
  onOpenChange,
}: ArticleDetailDialogProps) {
  const { data: allTags } = useTags();
  const { data: courses } = useCourses();
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  if (!article) return null;

  const course = courses?.find((c) => c.slug === article.course);

  // タグIDからタグ名を取得
  const tagNames = article.tags
    .map((tagId) => allTags?.find((t) => t.id === tagId)?.name)
    .filter(Boolean) as string[];

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90vh] max-w-2xl p-0">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="text-lg">{article.title}</DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[calc(90vh-80px)]">
            <div className="space-y-6 p-6 pt-4">
              {/* サムネイル */}
              {article.thumbnail && (
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={article.thumbnail}
                    alt={article.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* メタ情報 */}
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span>{course?.name ?? article.course}</span>
                <span>•</span>
                <span>{formatRelativeTime(article.createdAt)}</span>
              </div>

              {/* 説明 */}
              {article.description && (
                <p className="text-sm text-muted-foreground">
                  {article.description}
                </p>
              )}

              {/* タグ */}
              {tagNames.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tagNames.map((name) => (
                    <Badge key={name} variant="secondary">
                      {name}
                    </Badge>
                  ))}
                </div>
              )}

              {/* アクションボタン */}
              <div className="flex flex-wrap gap-2">
                <Button asChild>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    記事を開く
                  </a>
                </Button>
                <Button variant="outline" onClick={() => setShowEditDialog(true)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  編集
                </Button>
                <Button
                  variant="outline"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setShowDeleteDialog(true)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  削除
                </Button>
              </div>

              <Separator />

              {/* コメントセクション */}
              <div className="space-y-4">
                <h3 className="font-semibold">コメント</h3>
                <CommentForm articleId={article.id} />
                <CommentList
                  articleId={article.id}
                  comments={article.comments}
                />
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* 編集ダイアログ */}
      <ArticleFormDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        article={article}
      />

      {/* 削除確認ダイアログ */}
      <ArticleDeleteDialog
        article={article}
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onDeleted={() => onOpenChange(false)}
      />
    </>
  );
}
