import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTags, createTag } from '@/lib/firebase';
import { TagCategory } from '@/types';

// Query Keys
export const tagKeys = {
  all: ['tags'] as const,
};

/**
 * タグ一覧を取得
 */
export function useTags() {
  return useQuery({
    queryKey: tagKeys.all,
    queryFn: getTags,
    staleTime: 5 * 60 * 1000, // 5分キャッシュ
  });
}

/**
 * 新規タグを作成
 */
export function useCreateTag() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      name,
      category = 'other',
    }: {
      name: string;
      category?: TagCategory;
    }) => createTag(name, category),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tagKeys.all });
    },
  });
}
