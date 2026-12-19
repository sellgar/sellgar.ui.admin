import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Checkbox } from '@sellgar/kit';

import { ShopCarrierModifyControllerInterface } from '../../../../classes/controller/shop-carrier-modify/shop-carrier-modify-controller.interface.ts';
import type { ShopCarrierModifyInput } from '../../../../classes/controller/shop-carrier-modify/input/shop-carrier-modify.input.ts';

export const EnabledField: React.FC = () => {
  const { control } = useFormContext<ShopCarrierModifyInput>();
  const { field } = useController({ control, name: 'enabled' });
  const submit = useSubmit(ShopCarrierModifyControllerInterface);

  return (
    <Checkbox
      name={field.name}
      checked={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
      disabled={submit.inProcess}
      label={'Включён'}
      caption={'Разрешить назначение этого перевозчика заказам выбранного магазина.'}
    />
  );
};
