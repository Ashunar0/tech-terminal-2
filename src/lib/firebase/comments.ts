import { doc, getDoc, updateDoc, Timestamp, arrayUnion } from 'firebase/firestore';
import { db } from './config';
import { Comment, CommentFormData } from '@/types';
import { nanoid } from 'nanoid';

const ARTICLES_COLLECTION = 'articles';

/**
 * コメントを追加
 */
export async function addComment(
  articleId: string,
  data: CommentFormData
): Promise<Comment> {
  const docRef = doc(db, ARTICLES_COLLECTION, articleId);
  const now = Timestamp.now();

  const newComment: Comment = {
    id: nanoid(),
    text: data.text,
    authorName: data.authorName,
    createdAt: now,
    deletedAt: null,
  };

  await updateDoc(docRef, {
    comments: arrayUnion(newComment),
    updatedAt: now,
  });

  return newComment;
}

/**
 * コメントを削除（ソフトデリート）
 */
export async function deleteComment(
  articleId: string,
  commentId: string
): Promise<void> {
  const docRef = doc(db, ARTICLES_COLLECTION, articleId);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    throw new Error('Article not found');
  }

  const article = docSnap.data();
  const now = Timestamp.now();

  // コメント配列を更新（該当コメントのdeletedAtを設定）
  const updatedComments = article.comments.map((comment: Comment) => {
    if (comment.id === commentId) {
      return { ...comment, deletedAt: now };
    }
    return comment;
  });

  await updateDoc(docRef, {
    comments: updatedComments,
    updatedAt: now,
  });
}
