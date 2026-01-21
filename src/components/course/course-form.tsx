'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { courseSchema, CourseFormValues } from '@/lib/validations/course';
import { Course } from '@/types';

interface CourseFormProps {
  course?: Course;
  nextOrder: number;
  onSubmit: (data: CourseFormValues) => void;
  isSubmitting?: boolean;
}

export function CourseForm({
  course,
  nextOrder,
  onSubmit,
  isSubmitting = false,
}: CourseFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      name: course?.name || '',
      slug: course?.slug || '',
      color: course?.color || '#3B82F6',
      order: course?.order || nextOrder,
    },
  });

  const currentColor = watch('color');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* 名前 */}
      <div className="space-y-2">
        <Label htmlFor="name">名前 *</Label>
        <Input id="name" placeholder="コース名" {...register('name')} />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* スラッグ */}
      <div className="space-y-2">
        <Label htmlFor="slug">スラッグ *</Label>
        <Input
          id="slug"
          placeholder="course-slug"
          {...register('slug')}
          disabled={!!course}
        />
        {errors.slug && (
          <p className="text-sm text-destructive">{errors.slug.message}</p>
        )}
        {course && (
          <p className="text-xs text-muted-foreground">
            スラッグは変更できません
          </p>
        )}
      </div>

      {/* 色 */}
      <div className="space-y-2">
        <Label htmlFor="color">色 *</Label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            id="color"
            {...register('color')}
            className="h-10 w-20 cursor-pointer rounded border border-input"
          />
          <div
            className="flex h-10 items-center rounded-md border px-3 text-sm"
            style={{ backgroundColor: currentColor, color: '#fff' }}
          >
            {currentColor}
          </div>
        </div>
        {errors.color && (
          <p className="text-sm text-destructive">{errors.color.message}</p>
        )}
      </div>

      {/* 順番 */}
      <div className="space-y-2">
        <Label htmlFor="order">表示順 *</Label>
        <Input
          id="order"
          type="number"
          {...register('order', { valueAsNumber: true })}
        />
        {errors.order && (
          <p className="text-sm text-destructive">{errors.order.message}</p>
        )}
      </div>

      {/* 送信ボタン */}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {course ? '更新' : '追加'}
      </Button>
    </form>
  );
}
