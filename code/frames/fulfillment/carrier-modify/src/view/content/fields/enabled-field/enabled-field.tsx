import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Checkbox } from '@sellgar/kit';

import { CarrierModifyControllerInterface } from '../../../../classes/controller/carrier-modify/carrier-modify-controller.interface.ts';
import type { CarrierModifyInput } from '../../../../classes/controller/carrier-modify/input/carrier-modify.input.ts';

export const EnabledField: React.FC = () => {
  const { control } = useFormContext<CarrierModifyInput>();
  const { field } = useController({ control, name: 'enabled' });
  const submit = useSubmit(CarrierModifyControllerInterface);

  return (
    <Checkbox
      name={field.name}
      checked={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
      disabled={submit.inProcess}
      label={'Включён'}
      caption={'Отключение запрещает новые назначения перевозчика.'}
    />
  );
};
