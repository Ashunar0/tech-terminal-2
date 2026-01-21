import { Course, CourseSlug } from '@/types';

export const COURSE_SLUGS: CourseSlug[] = [
  'web',
  'game',
  'python',
  'webexpert',
  'portfolio',
  'ai',
];

export const COURSES: Course[] = [
  { id: 'web', name: 'Web', slug: 'web', order: 1 },
  { id: 'game', name: 'Game', slug: 'game', order: 2 },
  { id: 'python', name: 'Python', slug: 'python', order: 3 },
  { id: 'webexpert', name: 'Web Expert', slug: 'webexpert', order: 4 },
  { id: 'portfolio', name: 'Portfolio', slug: 'portfolio', order: 5 },
  { id: 'ai', name: 'AI', slug: 'ai', order: 6 },
];

export const COURSE_MAP: Record<CourseSlug, string> = {
  web: 'Web',
  game: 'Game',
  python: 'Python',
  webexpert: 'Web Expert',
  portfolio: 'Portfolio',
  ai: 'AI',
};
