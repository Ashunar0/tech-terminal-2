'use client';

import { useCallback, useMemo } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCourses } from '@/hooks';

const COURSE_PARAM = 'course';

interface CourseTabsProps {
  className?: string;
}

export function CourseTabs({ className }: CourseTabsProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { data: courses } = useCourses();

  const currentCourse = useMemo(() => {
    return searchParams.get(COURSE_PARAM) || 'all';
  }, [searchParams]);

  const handleCourseChange = useCallback(
    (value: string) => {
      const newParams = new URLSearchParams(searchParams.toString());
      if (value === 'all') {
        newParams.delete(COURSE_PARAM);
      } else {
        newParams.set(COURSE_PARAM, value);
      }
      // ページもリセット
      newParams.delete('page');
      router.push(`${pathname}?${newParams.toString()}`);
    },
    [searchParams, router, pathname]
  );

  return (
    <>
      {/* PC: タブ表示 */}
      <Tabs
        value={currentCourse}
        onValueChange={handleCourseChange}
        className={`hidden sm:block ${className || ''}`}
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          {courses?.map((course) => (
            <TabsTrigger key={course.slug} value={course.slug}>
              {course.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* SP: ドロップダウン表示 */}
      <Select value={currentCourse} onValueChange={handleCourseChange}>
        <SelectTrigger className={`sm:hidden ${className || ''}`}>
          <SelectValue placeholder="コースを選択" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          {courses?.map((course) => (
            <SelectItem key={course.slug} value={course.slug}>
              {course.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );
}
