import { describe, expect, it } from 'vitest';

import type { CreateCategoryInput } from '../input/create-category.input.ts';
import type { UpdateCategoryInput } from '../input/update-category.input.ts';
import { CategoryDtoMapper } from './category-dto.mapper.ts';

const createInput = (file: File): CreateCategoryInput => ({
  shopUuid: '4b4f8ced-78c1-41ed-80cc-901d540a0ba7',
  parentUuid: null,
  code: 'category',
  name: 'Бренд',
  description: 'Описание',
  images: [{ file, sortOrder: 0 }],
});

describe('CategoryDtoMapper', () => {
  it('сохраняет исходный File при создании вложенного DTO', () => {
    const file = new File(['image'], 'category.png', { type: 'image/png' });
    const input = createInput(file);
    Object.freeze(input.images?.[0]);
    Object.freeze(input.images);
    Object.freeze(input);

    const dto = CategoryDtoMapper.create(input);

    expect(dto).not.toBe(input);
    expect(dto.images).not.toBe(input.images);
    expect(dto.images?.[0].file).toBe(file);
  });

  it('сохраняет поля update и исходный File', () => {
    const file = new File(['image'], 'category.png', { type: 'image/png' });
    const input: UpdateCategoryInput = {
      ...createInput(file),
      uuid: '4b4f8ced-78c1-41ed-80cc-901d540a0ba7',
      expectedVersion: 3,
    };
    Object.freeze(input.images?.[0]);
    Object.freeze(input.images);
    Object.freeze(input);

    const dto = CategoryDtoMapper.update(input);

    expect(dto.expectedVersion).toBe(input.expectedVersion);
    expect(dto.images?.[0].file).toBe(file);
  });
});
