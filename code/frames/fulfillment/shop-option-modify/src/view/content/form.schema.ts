import * as yup from 'yup';

import type { ShopOptionModifyInput } from '../../classes/controller/shop-option-modify/input/shop-option-modify.input.ts';

export const schema: yup.ObjectSchema<ShopOptionModifyInput> = yup.object({
  name: yup.string().trim().max(256, 'Не больше 256 символов').required('Заполните поле'),
  sortOrder: yup
    .number()
    .typeError('Введите целое число')
    .integer('Введите целое число')
    .min(0, 'Не меньше 0')
    .max(2147483647, 'Слишком большое значение')
    .required('Заполните поле'),
  enabled: yup.boolean().defined(),
});
