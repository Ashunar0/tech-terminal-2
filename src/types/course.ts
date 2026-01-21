export type CourseSlug = string;

export interface Course {
  id: string;
  name: string;
  slug: string;
  color: string;
  order: number;
}
