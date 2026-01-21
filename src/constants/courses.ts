import { Course } from '@/types';

/**
 * デフォルトのコースデータ（シードデータ用）
 */
export const DEFAULT_COURSES: Course[] = [
  { id: 'web', name: 'Web', slug: 'web', color: '#E8606A', order: 1 },
  { id: 'game', name: 'Game', slug: 'game', color: '#52B1E8', order: 2 },
  { id: 'python', name: 'Python', slug: 'python', color: '#8BC227', order: 3 },
  { id: 'webexpert', name: 'Web Expert', slug: 'webexpert', color: '#B23B61', order: 4 },
  { id: 'portfolio', name: 'Portfolio', slug: 'portfolio', color: '#1CD2AB', order: 5 },
  { id: 'ai', name: 'AI', slug: 'ai', color: '#BCA81F', order: 6 },
];
