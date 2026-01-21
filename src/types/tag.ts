export type TagCategory = 'tech' | 'phase' | 'difficulty' | 'other';

export interface Tag {
  id: string;
  name: string;
  category: TagCategory;
  isPreset: boolean;
}
