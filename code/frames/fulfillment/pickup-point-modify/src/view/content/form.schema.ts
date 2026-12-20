import * as yup from 'yup';

import type { PickupPointModifyInput } from '../../classes/controller/pickup-point-modify/input/pickup-point-modify.input.ts';

export const schema: yup.ObjectSchema<PickupPointModifyInput> = yup.object({
  name: yup.string().trim().max(256, 'Не больше 256 символов').required('Заполните поле'),
  address: yup.string().trim().max(4096, 'Не больше 4096 символов').required('Заполните поле'),
  instructions: yup.string().trim().max(4096, 'Не больше 4096 символов').defined(),
  enabled: yup.boolean().defined(),
});
