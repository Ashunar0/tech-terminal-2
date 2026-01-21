'use client';

import { ArticleCard } from './article-card';
import { ArticleSkeleton, EmptyState } from '@/components/common';
import { Article } from '@/types';
import { cn } from '@/lib/utils';

interface ArticleListProps {
  articles: Article[] | undefined;
  isLoading: boolean;
  onArticleClick?: (article: Article) => void;
  className?: string;
}

export function ArticleList({
  articles,
  isLoading,
  onArticleClick,
  className,
}: ArticleListProps) {
  if (isLoading) {
    return <ArticleSkeleton count={6} />;
  }

  if (!articles || articles.length === 0) {
    return (
      <EmptyState
        title="記事がありません"
        description="条件に一致する記事が見つかりませんでした。フィルターを変更してみてください。"
      />
    );
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
        className
      )}
    >
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          onClick={() => onArticleClick?.(article)}
        />
      ))}
    </div>
  );
}
