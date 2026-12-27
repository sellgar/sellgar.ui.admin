import type { CategoryImageInput } from '@library/domain';
import * as yup from 'yup';

export interface IFormData {
  parentUuid: string | null;
  name: string;
  code: string;
  images: CategoryImageInput[];
  description: string;
}

export const schema: yup.ObjectSchema<IFormData> = yup.object({
  images: yup
    .array()
    .of(yup.mixed<CategoryImageInput>().required())
    .max(1, 'У категории может быть только одно изображение')
    .required(),
  parentUuid: yup.string().uuid().nullable().defined(),
  name: yup.string().trim().required('Введите название категории').max(512, 'Не более 512 символов'),
  code: yup
    .string()
    .trim()
    .defined()
    .max(256, 'Не более 256 символов')
    .matches(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
      message: 'Используйте строчные латинские буквы, цифры и одиночные дефисы между ними',
      excludeEmptyString: true,
    })
    .when('$editing', { is: true, then: (code) => code.required('Введите код категории') }),
  description: yup.string().defined(),
});
