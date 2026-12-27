import { describe, expect, it } from 'vitest';

import { CreateCategoryDto } from '../dto/create-category.dto.ts';
import { CategoryFormDataFactory } from './category-form-data.factory.ts';

describe('CategoryFormDataFactory', () => {
  it('переносит файл в FormData и оставляет в payload только его описание', () => {
    const file = new File(['category'], 'category.png', { type: 'image/png' });
    const dto = Object.assign(new CreateCategoryDto(), {
      shopUuid: '4b4f8ced-78c1-41ed-80cc-901d540a0ba7',
      parentUuid: null,
      code: 'category',
      name: 'Category',
      description: 'Description',
      images: [{ file, sortOrder: 0 }],
    });

    const formData = new CategoryFormDataFactory().create(dto);
    const payload = JSON.parse(String(formData.get('payload')));
    const localId = payload.images[0].localId;

    expect(localId).toEqual(expect.any(String));
    expect(formData.get(`image:${localId}`)).toMatchObject({
      name: 'category.png',
      type: 'image/png',
      size: file.size,
    });
    expect(payload.images[0]).toEqual({ localId, sortOrder: 0 });
    expect(payload.images[0]).not.toHaveProperty('file');
  });

  it('сохраняет ссылку на существующее изображение без файловой части', () => {
    const dto = Object.assign(new CreateCategoryDto(), {
      shopUuid: '4b4f8ced-78c1-41ed-80cc-901d540a0ba7',
      parentUuid: null,
      code: 'category',
      name: 'Category',
      description: 'Description',
      images: [{ imageUuid: '16b16fc6-d252-4846-8840-c9241749711e', sortOrder: 0 }],
    });

    const formData = new CategoryFormDataFactory().create(dto);
    const payload = JSON.parse(String(formData.get('payload')));

    expect([...formData.keys()]).toEqual(['payload']);
    expect(payload.images[0]).toEqual({
      imageUuid: '16b16fc6-d252-4846-8840-c9241749711e',
      sortOrder: 0,
    });
  });
  it('distinguishes an omitted images field from an explicit removal', () => {
    const factory = new CategoryFormDataFactory();
    for (const images of [undefined, []]) {
      const dto = Object.assign(new CreateCategoryDto(), { name: 'Категория', images });
      const payload = JSON.parse(String(factory.create(dto).get('payload')));
      if (images === undefined) expect(payload).not.toHaveProperty('images');
      else expect(payload.images).toEqual([]);
    }
  });
});
