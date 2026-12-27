import type { CategoryImageInput } from './category-image.input.ts';

export interface CreateCategoryInput {
  shopUuid: string;
  parentUuid: string | null;
  name: string;
  code?: string;
  images?: CategoryImageInput[];
  description: string | null;
}
