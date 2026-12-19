import * as yup from 'yup';

import type { ShopCarrierModifyInput } from '../../classes/controller/shop-carrier-modify/input/shop-carrier-modify.input.ts';

export const schema: yup.ObjectSchema<ShopCarrierModifyInput> = yup.object({
  enabled: yup.boolean().defined(),
});
