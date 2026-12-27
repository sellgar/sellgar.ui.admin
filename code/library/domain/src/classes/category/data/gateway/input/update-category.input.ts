import type { CategoryImageInput } from './category-image.input.ts';

export interface UpdateCategoryInput {
  uuid: string;
  expectedVersion: number;
  parentUuid: string | null;
  name: string;
  code?: string;
  images?: CategoryImageInput[];
  description: string | null;
}
