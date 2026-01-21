import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
  checkDuplicateUrl,
} from '@/lib/firebase';
import { ArticleFilters, ArticleFormData } from '@/types';
import { toast } from 'sonner';

// Query Keys
export const articleKeys = {
  all: ['articles'] as const,
  lists: () => [...articleKeys.all, 'list'] as const,
  list: (filters: ArticleFilters) => [
    ...articleKeys.lists(),
    filters.course,
    filters.tags.join(','),
    filters.query,
    filters.page,
  ] as const,
  details: () => [...articleKeys.all, 'detail'] as const,
  detail: (id: string) => [...articleKeys.details(), id] as const,
};

/**
 * 記事一覧を取得
 */
export function useArticles(filters: ArticleFilters) {
  return useQuery({
    queryKey: articleKeys.list(filters),
    queryFn: () => getArticles(filters),
    staleTime: 30 * 1000, // 30秒間はキャッシュを使用
  });
}

/**
 * 記事詳細を取得
 */
export function useArticle(id: string | null) {
  return useQuery({
    queryKey: articleKeys.detail(id ?? ''),
    queryFn: () => (id ? getArticleById(id) : null),
    enabled: !!id,
  });
}

/**
 * 記事を作成
 */
export function useCreateArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      data,
      initialComment,
    }: {
      data: ArticleFormData;
      initialComment?: { text: string; authorName: string };
    }) => {
      // URL重複チェック
      const { isDuplicate, existingArticle } = await checkDuplicateUrl(data.url);
      if (isDuplicate) {
        throw new Error(
          `この記事は既に登録されています: "${existingArticle?.title}"`
        );
      }
      return createArticle(data, initialComment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
      toast.success('記事を追加しました');
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : '記事の追加に失敗しました');
    },
  });
}

/**
 * 記事を更新
 */
export function useUpdateArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<ArticleFormData>;
    }) => {
      // URLが変更された場合は重複チェック
      if (data.url) {
        const { isDuplicate, existingArticle } = await checkDuplicateUrl(
          data.url,
          id
        );
        if (isDuplicate) {
          throw new Error(
            `この記事は既に登録されています: "${existingArticle?.title}"`
          );
        }
      }
      return updateArticle(id, data);
    },
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
      queryClient.invalidateQueries({ queryKey: articleKeys.detail(id) });
      toast.success('記事を更新しました');
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : '記事の更新に失敗しました');
    },
  });
}

/**
 * 記事を削除
 */
export function useDeleteArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteArticle(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: articleKeys.lists() });
      queryClient.removeQueries({ queryKey: articleKeys.detail(id) });
      toast.success('記事を削除しました');
    },
    onError: () => {
      toast.error('記事の削除に失敗しました');
    },
  });
}
