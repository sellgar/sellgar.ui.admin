import * as yup from 'yup';

import type { ShopReceivingInput } from '../../classes/controller/shop-receiving/input/shop-receiving.input.ts';

export const schema: yup.ObjectSchema<ShopReceivingInput> = yup.object({
  methodCodes: yup.array().of(yup.string().required()).defined(),
  pickupPointUuids: yup.array().of(yup.string().uuid().required()).defined(),
});
