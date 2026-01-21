'use client';

import Image from 'next/image';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Article } from '@/types';
import { useTags, useCourses } from '@/hooks';
import { cn } from '@/lib/utils';

interface ArticleCardProps {
  article: Article;
  onClick?: () => void;
  className?: string;
}

export function ArticleCard({ article, onClick, className }: ArticleCardProps) {
  const { data: allTags } = useTags();
  const { data: courses } = useCourses();
  const activeComments = article.comments.filter((c) => !c.deletedAt);
  const course = courses?.find((c) => c.slug === article.course);

  // タグIDからタグ名を取得
  const tagNames = article.tags
    .map((tagId) => allTags?.find((t) => t.id === tagId)?.name)
    .filter(Boolean) as string[];

  const handleExternalLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(article.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card
      className={cn(
        'cursor-pointer overflow-hidden transition-shadow hover:shadow-md py-2',
        className
      )}
      onClick={onClick}
    >
      {/* サムネイル */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {article.thumbnail ? (
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            No Image
          </div>
        )}
        {/* 外部リンクボタン */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              className="absolute right-2 top-2 h-8 w-8 opacity-80 hover:opacity-100"
              onClick={handleExternalLinkClick}
            >
              <ExternalLink className="h-4 w-4" />
              <span className="sr-only">記事を開く</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>記事を開く</TooltipContent>
        </Tooltip>
      </div>

      <CardContent className="p-4">
        {/* コース */}
        {course && (
          <Badge
            className="mb-2 text-xs text-white"
            style={{ backgroundColor: course.color }}
          >
            {course.name}
          </Badge>
        )}

        {/* タイトル */}
        <h3 className="mb-2 line-clamp-2 text-sm font-semibold">
          {article.title}
        </h3>

        {/* タグ */}
        {tagNames.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1">
            {tagNames.slice(0, 3).map((name) => (
              <Badge key={name} variant="secondary" className="text-xs">
                {name}
              </Badge>
            ))}
            {tagNames.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{tagNames.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* コメント数 */}
        {activeComments.length > 0 && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MessageCircle className="h-3 w-3" />
            <span>{activeComments.length}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
