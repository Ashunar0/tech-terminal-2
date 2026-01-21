import { Timestamp } from 'firebase/firestore';

export interface Comment {
  id: string;
  text: string;
  authorName: string;
  createdAt: Timestamp;
  deletedAt: Timestamp | null;
}

export interface CommentFormData {
  text: string;
  authorName: string;
}
