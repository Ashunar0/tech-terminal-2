import { collection, getDocs, addDoc, writeBatch, doc } from 'firebase/firestore';
import { db } from './config';
import { COURSES } from '@/constants/courses';
import { PRESET_TAGS } from '@/constants/tags';

/**
 * コースマスタデータを投入
 */
export async function seedCourses(): Promise<{ created: number; skipped: number }> {
  const coursesRef = collection(db, 'courses');
  const existingSnapshot = await getDocs(coursesRef);
  const existingIds = new Set(existingSnapshot.docs.map((doc) => doc.id));

  let created = 0;
  let skipped = 0;

  const batch = writeBatch(db);

  for (const course of COURSES) {
    if (existingIds.has(course.id)) {
      skipped++;
      continue;
    }

    const docRef = doc(db, 'courses', course.id);
    batch.set(docRef, {
      name: course.name,
      slug: course.slug,
      order: course.order,
    });
    created++;
  }

  if (created > 0) {
    await batch.commit();
  }

  return { created, skipped };
}

/**
 * プリセットタグを投入
 */
export async function seedTags(): Promise<{ created: number; skipped: number }> {
  const tagsRef = collection(db, 'tags');
  const existingSnapshot = await getDocs(tagsRef);
  const existingNames = new Set(
    existingSnapshot.docs.map((doc) => doc.data().name)
  );

  let created = 0;
  let skipped = 0;

  for (const tag of PRESET_TAGS) {
    if (existingNames.has(tag.name)) {
      skipped++;
      continue;
    }

    await addDoc(tagsRef, {
      name: tag.name,
      category: tag.category,
      isPreset: tag.isPreset,
    });
    created++;
  }

  return { created, skipped };
}

/**
 * 全ての初期データを投入
 */
export async function seedAll(): Promise<{
  courses: { created: number; skipped: number };
  tags: { created: number; skipped: number };
}> {
  const courses = await seedCourses();
  const tags = await seedTags();
  return { courses, tags };
}
