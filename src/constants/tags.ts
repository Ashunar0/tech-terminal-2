import { Tag, TagCategory } from '@/types';

export const TAG_CATEGORIES: TagCategory[] = [
  'tech',
  'phase',
  'difficulty',
  'other',
];

export const TAG_CATEGORY_LABELS: Record<TagCategory, string> = {
  tech: '技術',
  phase: 'フェーズ',
  difficulty: '難易度',
  other: 'その他',
};

export const PRESET_TAGS: Tag[] = [
  // 技術タグ
  { id: 'react', name: 'React', category: 'tech', isPreset: true },
  { id: 'nextjs', name: 'Next.js', category: 'tech', isPreset: true },
  { id: 'typescript', name: 'TypeScript', category: 'tech', isPreset: true },
  { id: 'javascript', name: 'JavaScript', category: 'tech', isPreset: true },
  { id: 'firebase', name: 'Firebase', category: 'tech', isPreset: true },
  { id: 'python', name: 'Python', category: 'tech', isPreset: true },
  { id: 'unity', name: 'Unity', category: 'tech', isPreset: true },
  { id: 'swift', name: 'Swift', category: 'tech', isPreset: true },
  { id: 'html', name: 'HTML', category: 'tech', isPreset: true },
  { id: 'css', name: 'CSS', category: 'tech', isPreset: true },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'tech', isPreset: true },
  { id: 'git', name: 'Git', category: 'tech', isPreset: true },

  // フェーズタグ
  { id: 'design', name: '設計', category: 'phase', isPreset: true },
  { id: 'implementation', name: '実装', category: 'phase', isPreset: true },
  { id: 'deploy', name: 'デプロイ', category: 'phase', isPreset: true },
  { id: 'debug', name: 'デバッグ', category: 'phase', isPreset: true },

  // 難易度タグ
  { id: 'beginner', name: '初心者向け', category: 'difficulty', isPreset: true },
  { id: 'intermediate', name: '中級者向け', category: 'difficulty', isPreset: true },
  { id: 'advanced', name: '上級者向け', category: 'difficulty', isPreset: true },
];

export const DEFAULT_PAGE_SIZE = 20;
