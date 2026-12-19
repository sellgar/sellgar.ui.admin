import * as yup from 'yup';

import type { DeliveryMethodModifyInput } from '../../classes/controller/delivery-method-modify/input/delivery-method-modify.input.ts';

export const schema: yup.ObjectSchema<DeliveryMethodModifyInput> = yup.object({
  name: yup.string().trim().max(256, 'Не больше 256 символов').required('Заполните поле'),
  enabled: yup.boolean().defined(),
});
