import {
  collection,
  getDocs,
  orderBy,
  query,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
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

export type CreateCourseInput = Omit<Course, 'id'>;

/**
 * コースを作成
 */
export async function createCourse(data: CreateCourseInput): Promise<Course> {
  const docRef = doc(collection(db, COURSES_COLLECTION));
  const newCourse: Course = {
    id: docRef.id,
    ...data,
  };

  await setDoc(docRef, {
    name: data.name,
    slug: data.slug,
    color: data.color,
    order: data.order,
  });

  return newCourse;
}

export type UpdateCourseInput = Partial<Omit<Course, 'id'>>;

/**
 * コースを更新
 */
export async function updateCourse(
  id: string,
  data: UpdateCourseInput
): Promise<void> {
  const docRef = doc(db, COURSES_COLLECTION, id);
  await updateDoc(docRef, data);
}

/**
 * コースを削除
 */
export async function deleteCourse(id: string): Promise<void> {
  const docRef = doc(db, COURSES_COLLECTION, id);
  await deleteDoc(docRef);
}
