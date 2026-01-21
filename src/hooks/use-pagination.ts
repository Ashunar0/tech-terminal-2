import { useCallback, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

const DEFAULT_PAGE_SIZE = 20;
const PAGE_PARAM = 'page';

interface UsePaginationOptions {
  pageSize?: number;
  totalItems: number;
}

interface UsePaginationReturn {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  goToPage: (page: number) => void;
  goToNextPage: () => void;
  goToPrevPage: () => void;
  startIndex: number;
  endIndex: number;
}

/**
 * ページネーション管理フック
 * URLのクエリパラメータでページ状態を管理
 */
export function usePagination({
  pageSize = DEFAULT_PAGE_SIZE,
  totalItems,
}: UsePaginationOptions): UsePaginationReturn {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const currentPage = useMemo(() => {
    const pageParam = searchParams.get(PAGE_PARAM);
    const page = pageParam ? parseInt(pageParam, 10) : 1;
    return isNaN(page) || page < 1 ? 1 : page;
  }, [searchParams]);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(totalItems / pageSize));
  }, [totalItems, pageSize]);

  // ページが範囲外の場合は補正
  const validCurrentPage = useMemo(() => {
    return Math.min(currentPage, totalPages);
  }, [currentPage, totalPages]);

  const hasNextPage = validCurrentPage < totalPages;
  const hasPrevPage = validCurrentPage > 1;

  const startIndex = (validCurrentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  const goToPage = useCallback(
    (page: number) => {
      const newParams = new URLSearchParams(searchParams.toString());
      if (page <= 1) {
        newParams.delete(PAGE_PARAM);
      } else {
        newParams.set(PAGE_PARAM, page.toString());
      }
      router.push(`${pathname}?${newParams.toString()}`);
    },
    [searchParams, router, pathname]
  );

  const goToNextPage = useCallback(() => {
    if (hasNextPage) {
      goToPage(validCurrentPage + 1);
    }
  }, [hasNextPage, validCurrentPage, goToPage]);

  const goToPrevPage = useCallback(() => {
    if (hasPrevPage) {
      goToPage(validCurrentPage - 1);
    }
  }, [hasPrevPage, validCurrentPage, goToPage]);

  return {
    currentPage: validCurrentPage,
    totalPages,
    pageSize,
    hasNextPage,
    hasPrevPage,
    goToPage,
    goToNextPage,
    goToPrevPage,
    startIndex,
    endIndex,
  };
}
