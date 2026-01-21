import { Timestamp } from 'firebase/firestore';
import { Comment } from './comment';
import { CourseSlug } from './course';

export interface Article {
  id: string;
  url: string;
  normalizedUrl: string;
  title: string;
  thumbnail: string;
  description: string;
  course: CourseSlug;
  tags: string[];
  comments: Comment[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
  deletedAt: Timestamp | null;
}

export interface ArticleFormData {
  url: string;
  title: string;
  thumbnail: string;
  description: string;
  course: CourseSlug;
  tags: string[];
}

export interface ArticleFilters {
  course: CourseSlug | 'all';
  tags: string[];
  query: string;
  page: number;
}
