export type CourseSlug =
  | 'web'
  | 'game'
  | 'python'
  | 'webexpert'
  | 'portfolio'
  | 'ai';

export interface Course {
  id: string;
  name: string;
  slug: CourseSlug;
  order: number;
}
