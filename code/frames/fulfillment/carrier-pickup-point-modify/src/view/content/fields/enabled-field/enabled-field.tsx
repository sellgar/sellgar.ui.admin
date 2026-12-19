import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Checkbox } from '@sellgar/kit';

import { CarrierPickupPointModifyControllerInterface } from '../../../../classes/controller/carrier-pickup-point-modify/carrier-pickup-point-modify-controller.interface.ts';
import type { CarrierPickupPointModifyInput } from '../../../../classes/controller/carrier-pickup-point-modify/input/carrier-pickup-point-modify.input.ts';

export const EnabledField: React.FC = () => {
  const { control } = useFormContext<CarrierPickupPointModifyInput>();
  const { field } = useController({ control, name: 'enabled' });
  const submit = useSubmit(CarrierPickupPointModifyControllerInterface);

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
