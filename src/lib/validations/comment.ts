import { z } from 'zod';

export const commentSchema = z.object({
  text: z
    .string()
    .min(1, 'コメントを入力してください')
    .max(500, 'コメントは500文字以内で入力してください'),
  authorName: z
    .string()
    .min(1, '名前を入力してください')
    .max(20, '名前は20文字以内で入力してください'),
});

export type CommentFormValues = z.infer<typeof commentSchema>;
