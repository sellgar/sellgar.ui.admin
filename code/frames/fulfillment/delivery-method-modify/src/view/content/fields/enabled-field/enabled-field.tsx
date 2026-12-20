import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Checkbox } from '@sellgar/kit';

import { DeliveryMethodModifyControllerInterface } from '../../../../classes/controller/delivery-method-modify/delivery-method-modify-controller.interface.ts';
import type { DeliveryMethodModifyInput } from '../../../../classes/controller/delivery-method-modify/input/delivery-method-modify.input.ts';

export const EnabledField: React.FC = () => {
  const { control } = useFormContext<DeliveryMethodModifyInput>();
  const { field } = useController({ control, name: 'enabled' });
  const submit = useSubmit(DeliveryMethodModifyControllerInterface);

  return (
    <Checkbox
      name={field.name}
      checked={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
      disabled={submit.inProcess}
      label={'Доступен покупателям'}
      caption={'После подключения к магазину этот способ можно будет выбрать при оформлении заказа.'}
    />
  );
};
