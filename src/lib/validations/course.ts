import { z } from 'zod';

export const courseSchema = z.object({
  name: z
    .string()
    .min(1, '名前を入力してください')
    .max(50, '名前は50文字以内で入力してください'),
  slug: z
    .string()
    .min(1, 'スラッグを入力してください')
    .max(30, 'スラッグは30文字以内で入力してください')
    .regex(/^[a-z0-9-]+$/, 'スラッグは英小文字、数字、ハイフンのみ使用可能です'),
  color: z
    .string()
    .min(1, '色を選択してください')
    .regex(/^#[0-9A-Fa-f]{6}$/, '有効な16進数カラーコードを入力してください'),
  order: z.number().int().positive('順番は正の整数を入力してください'),
});

export type CourseFormValues = z.infer<typeof courseSchema>;
