'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, RefreshCw, X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { articleSchema, ArticleFormValues } from '@/lib/validations/article';
import { useFetchOGP, useTags, useCreateTag, useCourses } from '@/hooks';
import { Article } from '@/types';
import { cn } from '@/lib/utils';

interface ArticleFormProps {
  article?: Article;
  onSubmit: (data: ArticleFormValues) => void;
  isSubmitting?: boolean;
}

export function ArticleForm({
  article,
  onSubmit,
  isSubmitting = false,
}: ArticleFormProps) {
  const { data: allTags } = useTags();
  const { data: courses } = useCourses();
  const createTag = useCreateTag();
  const fetchOGP = useFetchOGP();
  const [newTagName, setNewTagName] = useState('');
  const [showNewTagInput, setShowNewTagInput] = useState(false);
  const newTagInputRef = useRef<HTMLInputElement>(null);

  // 新しいタグ入力欄が表示されたらフォーカス
  useEffect(() => {
    if (showNewTagInput) {
      newTagInputRef.current?.focus();
    }
  }, [showNewTagInput]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ArticleFormValues>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      url: article?.url || '',
      title: article?.title || '',
      thumbnail: article?.thumbnail || '',
      description: article?.description || '',
      course: article?.course || undefined,
      tags: article?.tags || [],
    },
  });

  const url = watch('url');
  const thumbnail = watch('thumbnail');
  const selectedTags = watch('tags');

  // OGP取得
  const handleFetchOGP = async () => {
    if (!url) return;

    try {
      const ogpData = await fetchOGP.mutateAsync(url);
      if (ogpData.title) setValue('title', ogpData.title);
      if (ogpData.description) setValue('description', ogpData.description);
      if (ogpData.image) setValue('thumbnail', ogpData.image);
    } catch (error) {
      // エラーはミューテーションで処理される
    }
  };

  // URL変更時に自動でOGP取得（新規作成時のみ）
  useEffect(() => {
    if (!article && url && url.startsWith('https://')) {
      const timer = setTimeout(() => {
        handleFetchOGP();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [url, article]);

  // タグ選択の切り替え
  const handleTagToggle = (tagId: string) => {
    const current = selectedTags || [];
    const newTags = current.includes(tagId)
      ? current.filter((t) => t !== tagId)
      : [...current, tagId];
    setValue('tags', newTags);
  };

  // 新しいタグを追加
  const handleAddNewTag = async () => {
    if (!newTagName.trim()) return;

    try {
      const newTag = await createTag.mutateAsync({
        name: newTagName.trim(),
        category: 'other',
      });
      handleTagToggle(newTag.id);
      setNewTagName('');
      setShowNewTagInput(false);
    } catch (error) {
      // エラーはミューテーションで処理される
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* URL入力 */}
      <div className="space-y-2">
        <Label htmlFor="url">URL <span className="text-destructive">*</span></Label>
        <div className="flex gap-2">
          <Input
            id="url"
            placeholder="https://example.com/article"
            {...register('url')}
            className="flex-1"
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleFetchOGP}
            disabled={fetchOGP.isPending || !url}
          >
            {fetchOGP.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
          </Button>
        </div>
        {errors.url && (
          <p className="text-sm text-destructive">{errors.url.message}</p>
        )}
      </div>

      {/* OGPプレビュー / サムネイル */}
      {thumbnail && (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src={thumbnail}
            alt="サムネイル"
            fill
            className="object-cover"
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute right-2 top-2 h-6 w-6"
            onClick={() => setValue('thumbnail', '')}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}

      {/* タイトル入力 */}
      <div className="space-y-2">
        <Label htmlFor="title">タイトル <span className="text-destructive">*</span></Label>
        <Input
          id="title"
          placeholder="記事のタイトル"
          {...register('title')}
        />
        {errors.title && (
          <p className="text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      {/* 説明入力 */}
      <div className="space-y-2">
        <Label htmlFor="description">説明</Label>
        <Textarea
          id="description"
          placeholder="記事の説明"
          {...register('description')}
          rows={3}
        />
      </div>

      {/* コース選択 */}
      <div className="space-y-2">
        <Label>コース <span className="text-destructive">*</span></Label>
        <Select
          defaultValue={article?.course}
          onValueChange={(value) => setValue('course', value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="コースを選択" />
          </SelectTrigger>
          <SelectContent>
            {courses?.map((course) => (
              <SelectItem key={course.slug} value={course.slug}>
                {course.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.course && (
          <p className="text-sm text-destructive">{errors.course.message}</p>
        )}
      </div>

      {/* タグ選択 */}
      <div className="space-y-2">
        <Label>タグ</Label>
        <div className="flex flex-wrap gap-2">
          {allTags?.map((tag) => {
            const isSelected = selectedTags?.includes(tag.id);
            return (
              <Badge
                key={tag.id}
                variant={isSelected ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => handleTagToggle(tag.id)}
              >
                {tag.name}
              </Badge>
            );
          })}
          {showNewTagInput ? (
            <div className="flex items-center gap-1">
              <Input
                ref={newTagInputRef}
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                placeholder="新しいタグ"
                className="h-6 w-24 text-xs"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddNewTag();
                  }
                  if (e.key === 'Escape') {
                    setShowNewTagInput(false);
                    setNewTagName('');
                  }
                }}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={handleAddNewTag}
                disabled={createTag.isPending}
              >
                {createTag.isPending ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Plus className="h-3 w-3" />
                )}
              </Button>
            </div>
          ) : (
            <Badge
              variant="outline"
              className="cursor-pointer border-dashed"
              onClick={() => setShowNewTagInput(true)}
            >
              <Plus className="mr-1 h-3 w-3" />
              新しいタグ
            </Badge>
          )}
        </div>
        {errors.tags && (
          <p className="text-sm text-destructive">{errors.tags.message}</p>
        )}
      </div>

      {/* 送信ボタン */}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {article ? '更新' : '追加'}
      </Button>
    </form>
  );
}
