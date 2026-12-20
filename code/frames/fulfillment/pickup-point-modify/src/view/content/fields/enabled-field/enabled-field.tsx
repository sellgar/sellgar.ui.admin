import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Checkbox } from '@sellgar/kit';

import { PickupPointModifyControllerInterface } from '../../../../classes/controller/pickup-point-modify/pickup-point-modify-controller.interface.ts';
import type { PickupPointModifyInput } from '../../../../classes/controller/pickup-point-modify/input/pickup-point-modify.input.ts';

export const EnabledField: React.FC = () => {
  const { control } = useFormContext<PickupPointModifyInput>();
  const { field } = useController({ control, name: 'enabled' });
  const submit = useSubmit(PickupPointModifyControllerInterface);

  return (
    <Checkbox
      name={field.name}
      checked={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
      disabled={submit.inProcess}
      label={'Доступен покупателям'}
      caption={'После подключения к магазину этот ПВЗ можно будет выбрать при оформлении заказа.'}
    />
  );
};
