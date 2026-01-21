import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from './config';
import { Course } from '@/types';

const COURSES_COLLECTION = 'courses';

/**
 * コース一覧を取得
 */
export async function getCourses(): Promise<Course[]> {
  const coursesRef = collection(db, COURSES_COLLECTION);
  const q = query(coursesRef, orderBy('order', 'asc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Course[];
}
