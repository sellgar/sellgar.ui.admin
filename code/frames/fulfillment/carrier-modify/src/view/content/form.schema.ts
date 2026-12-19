import * as yup from 'yup';

import type { CarrierModifyInput } from '../../classes/controller/carrier-modify/input/carrier-modify.input.ts';

export const schema: yup.ObjectSchema<CarrierModifyInput> = yup.object({
  code: yup
    .string()
    .trim()
    .max(64, 'Не больше 64 символов')
    .required('Заполните поле')
    .matches(
      /^[a-z][a-z0-9_]{1,63}$/,
      'От 2 до 64 символов: латинские строчные буквы, цифры и подчёркивание; первая — буква',
    ),
  name: yup.string().trim().max(256, 'Не больше 256 символов').required('Заполните поле'),
  enabled: yup.boolean().defined(),
});
