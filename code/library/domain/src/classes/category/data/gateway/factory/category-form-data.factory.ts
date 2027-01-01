import { Injectable } from '@sellgar/app';
import { uuid } from '@utils/generate';

import { CreateCategoryDto } from '../dto/create-category.dto.ts';
import { UpdateCategoryDto } from '../dto/update-category.dto.ts';
import { CategoryFormDataFactoryInterface } from './category-form-data-factory.interface.ts';

@Injectable()
export class CategoryFormDataFactory implements CategoryFormDataFactoryInterface {
  create(dto: CreateCategoryDto | UpdateCategoryDto): FormData {
    const formData = new FormData();
    const images = dto.images?.map((image, index) => {
      const sortOrder = image.sortOrder ?? index;

      if (!image.file) {
        return {
          imageUuid: image.imageUuid,
          source: image.source,
          path: image.path,
          fileName: image.fileName,
          sortOrder,
        };
      }

      const localId = uuid();
      formData.append(`image:${localId}`, image.file, image.file.name);
      return { localId, sortOrder };
    });

    formData.append('payload', JSON.stringify({ ...dto, images }));
    return formData;
  }
}
