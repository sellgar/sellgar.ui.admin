import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Checkbox } from '@sellgar/kit';

import { ShopPickupPointModifyControllerInterface } from '../../../../classes/controller/shop-pickup-point-modify/shop-pickup-point-modify-controller.interface.ts';
import type { ShopPickupPointModifyInput } from '../../../../classes/controller/shop-pickup-point-modify/input/shop-pickup-point-modify.input.ts';

export const EnabledField: React.FC = () => {
  const { control } = useFormContext<ShopPickupPointModifyInput>();
  const { field } = useController({ control, name: 'enabled' });
  const submit = useSubmit(ShopPickupPointModifyControllerInterface);

  return (
    <Checkbox
      name={field.name}
      checked={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
      disabled={submit.inProcess}
      label={'Включён'}
      caption={'Отключённый пункт не предлагается для нового выбора.'}
    />
  );
};
