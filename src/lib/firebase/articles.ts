import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  QueryConstraint,
} from 'firebase/firestore';
import { db } from './config';
import { Article, ArticleFormData, ArticleFilters, Comment } from '@/types';
import { normalizeUrl } from '@/lib/utils/url';
import { nanoid } from 'nanoid';

const ARTICLES_COLLECTION = 'articles';
const PAGE_SIZE = 20;

/**
 * 記事一覧を取得（フィルター対応）
 */
export async function getArticles(
  filters: ArticleFilters
): Promise<{ articles: Article[]; lastDoc: null }> {
  const articlesRef = collection(db, ARTICLES_COLLECTION);

  // シンプルなクエリ（インデックス不要）
  const constraints: QueryConstraint[] = [
    where('deletedAt', '==', null),
    orderBy('createdAt', 'desc'),
  ];

  const q = query(articlesRef, ...constraints);
  const snapshot = await getDocs(q);

  const articles = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Article[];

  // クライアントサイドでフィルター適用
  let filteredArticles = articles;

  // コースフィルター
  if (filters.course !== 'all') {
    filteredArticles = filteredArticles.filter(
      (article) => article.course === filters.course
    );
  }

  // タグフィルター
  if (filters.tags.length > 0) {
    filteredArticles = filteredArticles.filter((article) =>
      filters.tags.every((tag) => article.tags.includes(tag))
    );
  }

  // 検索フィルター
  if (filters.query) {
    const searchQuery = filters.query.toLowerCase();
    filteredArticles = filteredArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(searchQuery) ||
        article.description.toLowerCase().includes(searchQuery) ||
        article.tags.some((tag) => tag.toLowerCase().includes(searchQuery)) ||
        article.comments.some(
          (comment) =>
            comment.deletedAt === null &&
            comment.text.toLowerCase().includes(searchQuery)
        )
    );
  }

  return { articles: filteredArticles, lastDoc: null };
}

/**
 * 記事詳細を取得
 */
export async function getArticleById(id: string): Promise<Article | null> {
  const docRef = doc(db, ARTICLES_COLLECTION, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  const data = docSnap.data();
  if (data.deletedAt !== null) {
    return null;
  }

  return {
    id: docSnap.id,
    ...data,
  } as Article;
}

/**
 * 記事を作成
 */
export async function createArticle(
  data: ArticleFormData,
  initialComment?: { text: string; authorName: string }
): Promise<string> {
  const now = Timestamp.now();
  const normalizedUrl = normalizeUrl(data.url);

  const comments: Comment[] = initialComment
    ? [
        {
          id: nanoid(),
          text: initialComment.text,
          authorName: initialComment.authorName,
          createdAt: now,
          deletedAt: null,
        },
      ]
    : [];

  const articleData = {
    url: data.url,
    normalizedUrl,
    title: data.title,
    thumbnail: data.thumbnail || '',
    description: data.description || '',
    course: data.course,
    tags: data.tags,
    comments,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
  };

  const docRef = await addDoc(collection(db, ARTICLES_COLLECTION), articleData);
  return docRef.id;
}

/**
 * 記事を更新
 */
export async function updateArticle(
  id: string,
  data: Partial<ArticleFormData>
): Promise<void> {
  const docRef = doc(db, ARTICLES_COLLECTION, id);
  const updateData: Record<string, unknown> = {
    ...data,
    updatedAt: Timestamp.now(),
  };

  // URLが更新された場合は正規化URLも更新
  if (data.url) {
    updateData.normalizedUrl = normalizeUrl(data.url);
  }

  await updateDoc(docRef, updateData);
}

/**
 * 記事を削除（ソフトデリート）
 */
export async function deleteArticle(id: string): Promise<void> {
  const docRef = doc(db, ARTICLES_COLLECTION, id);
  await updateDoc(docRef, {
    deletedAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
}

/**
 * URL重複チェック
 */
export async function checkDuplicateUrl(
  url: string,
  excludeId?: string
): Promise<{ isDuplicate: boolean; existingArticle?: Article }> {
  const normalized = normalizeUrl(url);
  const articlesRef = collection(db, ARTICLES_COLLECTION);

  const q = query(
    articlesRef,
    where('normalizedUrl', '==', normalized),
    where('deletedAt', '==', null),
    limit(1)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return { isDuplicate: false };
  }

  const existingDoc = snapshot.docs[0];

  // 自分自身は除外
  if (excludeId && existingDoc.id === excludeId) {
    return { isDuplicate: false };
  }

  return {
    isDuplicate: true,
    existingArticle: {
      id: existingDoc.id,
      ...existingDoc.data(),
    } as Article,
  };
}
