import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  orderBy,
} from 'firebase/firestore';
import { db } from './config';
import { Tag, TagCategory } from '@/types';

const TAGS_COLLECTION = 'tags';

/**
 * タグ一覧を取得
 */
export async function getTags(): Promise<Tag[]> {
  const tagsRef = collection(db, TAGS_COLLECTION);
  const q = query(tagsRef, orderBy('category', 'asc'), orderBy('name', 'asc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Tag[];
}

/**
 * カテゴリ別タグを取得
 */
export async function getTagsByCategory(category: TagCategory): Promise<Tag[]> {
  const tagsRef = collection(db, TAGS_COLLECTION);
  const q = query(
    tagsRef,
    where('category', '==', category),
    orderBy('name', 'asc')
  );
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Tag[];
}

/**
 * 新規タグを追加
 */
export async function createTag(
  name: string,
  category: TagCategory = 'other'
): Promise<Tag> {
  const tagsRef = collection(db, TAGS_COLLECTION);

  // 既存タグチェック
  const existingQuery = query(tagsRef, where('name', '==', name));
  const existingSnapshot = await getDocs(existingQuery);

  if (!existingSnapshot.empty) {
    const existingDoc = existingSnapshot.docs[0];
    return {
      id: existingDoc.id,
      ...existingDoc.data(),
    } as Tag;
  }

  // 新規作成
  const tagData = {
    name,
    category,
    isPreset: false,
  };

  const docRef = await addDoc(tagsRef, tagData);
  return {
    id: docRef.id,
    ...tagData,
  };
}
