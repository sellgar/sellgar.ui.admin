import * as yup from 'yup';

import type { CarrierPickupPointModifyInput } from '../../classes/controller/carrier-pickup-point-modify/input/carrier-pickup-point-modify.input.ts';

export const schema: yup.ObjectSchema<CarrierPickupPointModifyInput> = yup.object({
  code: yup.string().trim().max(128, 'Не больше 128 символов').required('Заполните поле'),
  name: yup.string().trim().max(256, 'Не больше 256 символов').required('Заполните поле'),
  address: yup.string().trim().max(4096, 'Не больше 4096 символов').required('Заполните поле'),
  instructions: yup.string().trim().max(4096, 'Не больше 4096 символов').defined(),
  enabled: yup.boolean().defined(),
});
