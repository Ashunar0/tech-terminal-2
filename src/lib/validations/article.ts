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
  thumbnail: z.string(),
  description: z.string(),
  course: z.enum(['web', 'game', 'python', 'webexpert', 'portfolio', 'ai'], {
    message: 'コースを選択してください',
  }),
  tags: z.array(z.string()).max(10, 'タグは10個以内で選択してください'),
});

export type ArticleFormValues = z.infer<typeof articleSchema>;
