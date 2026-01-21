import { z } from 'zod';

export const articleSchema = z.object({
  url: z
    .string()
    .min(1, 'URLを入力してください')
    .url('有効なURLを入力してください')
    .startsWith('https://', 'https://で始まるURLを入力してください'),
  title: z
    .string()
    .min(1, 'タイトルを入力してください')
    .max(200, 'タイトルは200文字以内で入力してください'),
  thumbnail: z.string().optional().default(''),
  description: z.string().optional().default(''),
  course: z.enum(['web', 'game', 'python', 'webexpert', 'portfolio', 'ai'], {
    required_error: 'コースを選択してください',
  }),
  tags: z
    .array(z.string())
    .max(10, 'タグは10個以内で選択してください')
    .default([]),
});

export type ArticleFormValues = z.infer<typeof articleSchema>;
