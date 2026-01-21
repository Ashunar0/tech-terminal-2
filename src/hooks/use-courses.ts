import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  CreateCourseInput,
  UpdateCourseInput,
} from '@/lib/firebase';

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

/**
 * コースを作成
 */
export function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCourseInput) => createCourse(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all });
    },
  });
}

/**
 * コースを更新
 */
export function useUpdateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCourseInput }) =>
      updateCourse(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all });
    },
  });
}

/**
 * コースを削除
 */
export function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCourse(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: courseKeys.all });
    },
  });
}
