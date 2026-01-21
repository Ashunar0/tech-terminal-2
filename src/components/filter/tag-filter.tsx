'use client';

import { useCallback, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { useTags } from '@/hooks';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

const TAGS_PARAM = 'tags';

interface TagFilterProps {
  className?: string;
}

export function TagFilter({ className }: TagFilterProps) {
  const { data: tags, isLoading } = useTags();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const selectedTags = useMemo(() => {
    const tagsParam = searchParams.get(TAGS_PARAM);
    return tagsParam ? tagsParam.split(',') : [];
  }, [searchParams]);

  const handleTagToggle = useCallback(
    (tagId: string) => {
      const newParams = new URLSearchParams(searchParams.toString());
      const newTags = selectedTags.includes(tagId)
        ? selectedTags.filter((t) => t !== tagId)
        : [...selectedTags, tagId];

      if (newTags.length > 0) {
        newParams.set(TAGS_PARAM, newTags.join(','));
      } else {
        newParams.delete(TAGS_PARAM);
      }
      // ページもリセット
      newParams.delete('page');
      router.push(`${pathname}?${newParams.toString()}`);
    },
    [searchParams, selectedTags, router, pathname]
  );

  if (isLoading) {
    return (
      <div className={cn('flex flex-wrap gap-2', className)}>
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-6 w-16 rounded-full" />
        ))}
      </div>
    );
  }

  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {tags.map((tag) => {
        const isSelected = selectedTags.includes(tag.id);
        return (
          <Badge
            key={tag.id}
            variant={isSelected ? 'default' : 'outline'}
            className="cursor-pointer transition-colors hover:bg-primary/10"
            onClick={() => handleTagToggle(tag.id)}
          >
            {tag.name}
          </Badge>
        );
      })}
    </div>
  );
}
