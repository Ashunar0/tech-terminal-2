'use client';

import { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CourseCard } from './course-card';
import { CourseForm } from './course-form';
import { useCourses, useCreateCourse, useUpdateCourse } from '@/hooks';
import { Course } from '@/types';
import { CourseFormValues } from '@/lib/validations/course';

export function CourseList() {
  const { data: courses, isLoading } = useCourses();
  const createCourse = useCreateCourse();
  const updateCourse = useUpdateCourse();

  const [showFormDialog, setShowFormDialog] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [localCourses, setLocalCourses] = useState<Course[]>([]);

  // サーバーデータをローカルに同期
  useEffect(() => {
    if (courses) {
      setLocalCourses(courses);
    }
  }, [courses]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleCreate = async (data: CourseFormValues) => {
    await createCourse.mutateAsync(data);
    setShowFormDialog(false);
  };

  const handleUpdate = async (data: CourseFormValues) => {
    if (!editingCourse) return;
    await updateCourse.mutateAsync({
      id: editingCourse.id,
      data: {
        name: data.name,
        color: data.color,
        order: data.order,
      },
    });
    setEditingCourse(null);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = localCourses.findIndex((c) => c.id === active.id);
    const newIndex = localCourses.findIndex((c) => c.id === over.id);

    // 楽観的更新: 即座にUIを更新
    const reordered = arrayMove(localCourses, oldIndex, newIndex);
    setLocalCourses(reordered);

    // バックグラウンドでFirestoreを更新
    const updates = reordered.map((course, index) => ({
      id: course.id,
      order: index + 1,
    }));

    for (const update of updates) {
      const original = courses?.find((c) => c.id === update.id);
      if (original && original.order !== update.order) {
        updateCourse.mutate({
          id: update.id,
          data: { order: update.order },
        });
      }
    }
  };

  const nextOrder = localCourses.length > 0
    ? Math.max(...localCourses.map((c) => c.order), 0) + 1
    : 1;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">コース管理</h2>
        <Button size="sm" onClick={() => setShowFormDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          コースを追加
        </Button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis]}
      >
        <SortableContext
          items={localCourses.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {localCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onEdit={() => setEditingCourse(course)}
              />
            ))}
            {localCourses.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-8">
                コースがありません
              </p>
            )}
          </div>
        </SortableContext>
      </DndContext>

      {/* 新規作成ダイアログ */}
      <Dialog open={showFormDialog} onOpenChange={setShowFormDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>コースを追加</DialogTitle>
          </DialogHeader>
          <CourseForm
            nextOrder={nextOrder}
            onSubmit={handleCreate}
            isSubmitting={createCourse.isPending}
          />
        </DialogContent>
      </Dialog>

      {/* 編集ダイアログ */}
      <Dialog
        open={!!editingCourse}
        onOpenChange={(open) => !open && setEditingCourse(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>コースを編集</DialogTitle>
          </DialogHeader>
          {editingCourse && (
            <CourseForm
              course={editingCourse}
              nextOrder={nextOrder}
              onSubmit={handleUpdate}
              isSubmitting={updateCourse.isPending}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
