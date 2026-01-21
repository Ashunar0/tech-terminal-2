import { useQuery } from '@tanstack/react-query';
import { getCourses } from '@/lib/firebase';

// Query Keys
export const courseKeys = {
  all: ['courses'] as const,
};

/**
 * コース一覧を取得
 */
export function useCourses() {
  return useQuery({
    queryKey: courseKeys.all,
    queryFn: getCourses,
    staleTime: Infinity, // マスタデータなので常にキャッシュ
  });
}
