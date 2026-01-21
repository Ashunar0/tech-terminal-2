'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header, Container } from '@/components/layout';
import { CourseTabs, SearchBar, TagFilter } from '@/components/filter';
import { ArticleList, ArticleFormDialog, ArticleDetailDialog } from '@/components/article';
import { Pagination } from '@/components/common';
import { useArticles, usePagination } from '@/hooks';
import { Article, ArticleFilters, CourseSlug } from '@/types';

const PAGE_SIZE = 20;
const MIN_LOADING_TIME = 1000; // 最低1秒間ローディング表示

function HomeContent() {
  const searchParams = useSearchParams();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [minLoadingPassed, setMinLoadingPassed] = useState(false);

  // URLパラメータからフィルター状態を復元
  const filters: ArticleFilters = useMemo(() => ({
    course: (searchParams.get('course') as CourseSlug | null) || 'all',
    tags: searchParams.get('tags')?.split(',').filter(Boolean) || [],
    query: searchParams.get('q') || '',
    page: parseInt(searchParams.get('page') || '1', 10),
  }), [searchParams]);

  // 記事一覧取得
  const { data, isLoading: isQueryLoading } = useArticles(filters);
  const articles = data?.articles || [];

  // 最低ローディング時間を確保
  useEffect(() => {
    setMinLoadingPassed(false);
    const timer = setTimeout(() => {
      setMinLoadingPassed(true);
    }, MIN_LOADING_TIME);
    return () => clearTimeout(timer);
  }, [filters]);

  const isLoading = isQueryLoading || !minLoadingPassed;

  // ページネーション
  const pagination = usePagination({
    pageSize: PAGE_SIZE,
    totalItems: articles.length,
  });

  // ページネーション適用（クライアントサイド）
  const paginatedArticles = useMemo(() => {
    const start = (pagination.currentPage - 1) * PAGE_SIZE;
    return articles.slice(start, start + PAGE_SIZE);
  }, [articles, pagination.currentPage]);

  return (
    <div className="min-h-screen bg-background">
      <Header onAddArticle={() => setShowAddDialog(true)} />

      <Container>
        <div className="space-y-6">
          {/* コースタブ */}
          <CourseTabs />

          {/* 検索とフィルター */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <SearchBar className="w-full sm:max-w-xs" />
            <TagFilter className="flex-1" />
          </div>

          {/* 記事一覧 */}
          <ArticleList
            articles={paginatedArticles}
            isLoading={isLoading}
            onArticleClick={setSelectedArticle}
          />

          {/* ページネーション */}
          {articles.length > PAGE_SIZE && (
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={pagination.goToPage}
              className="mt-8"
            />
          )}
        </div>
      </Container>

      {/* 記事追加ダイアログ */}
      <ArticleFormDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
      />

      {/* 記事詳細ダイアログ */}
      <ArticleDetailDialog
        article={selectedArticle}
        open={!!selectedArticle}
        onOpenChange={(open) => !open && setSelectedArticle(null)}
      />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <HomeContent />
    </Suspense>
  );
}
