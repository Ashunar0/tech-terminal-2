'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { commentSchema, CommentFormValues } from '@/lib/validations/comment';
import { useAddComment } from '@/hooks';

interface CommentFormProps {
  articleId: string;
}

export function CommentForm({ articleId }: CommentFormProps) {
  const addComment = useAddComment();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentFormValues>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      text: '',
      authorName: '',
    },
  });

  const onSubmit = async (data: CommentFormValues) => {
    try {
      await addComment.mutateAsync({ articleId, data });
      reset();
    } catch (error) {
      // エラーはミューテーションで処理される
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="authorName">名前</Label>
        <Input
          id="authorName"
          placeholder="あなたの名前"
          {...register('authorName')}
        />
        {errors.authorName && (
          <p className="text-sm text-destructive">{errors.authorName.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="text">コメント</Label>
        <Textarea
          id="text"
          placeholder="コメントを入力..."
          {...register('text')}
          rows={3}
        />
        {errors.text && (
          <p className="text-sm text-destructive">{errors.text.message}</p>
        )}
      </div>

      <Button type="submit" disabled={addComment.isPending} className="w-full">
        {addComment.isPending && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        )}
        コメントを投稿
      </Button>
    </form>
  );
}
