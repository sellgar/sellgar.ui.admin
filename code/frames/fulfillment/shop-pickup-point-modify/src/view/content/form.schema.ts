import * as yup from 'yup';

import type { ShopPickupPointModifyInput } from '../../classes/controller/shop-pickup-point-modify/input/shop-pickup-point-modify.input.ts';

export const schema: yup.ObjectSchema<ShopPickupPointModifyInput> = yup.object({
  addressUuid: yup.string().uuid('Выберите адрес').required('Выберите адрес магазина'),
  name: yup.string().trim().max(256, 'Не больше 256 символов').required('Заполните поле'),
  instructions: yup.string().trim().max(4096, 'Не больше 4096 символов').defined(),
  enabled: yup.boolean().defined(),
});
