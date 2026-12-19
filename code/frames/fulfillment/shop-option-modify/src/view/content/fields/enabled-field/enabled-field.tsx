import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Checkbox } from '@sellgar/kit';

import { ShopOptionModifyControllerInterface } from '../../../../classes/controller/shop-option-modify/shop-option-modify-controller.interface.ts';
import type { ShopOptionModifyInput } from '../../../../classes/controller/shop-option-modify/input/shop-option-modify.input.ts';

export const EnabledField: React.FC = () => {
  const { control } = useFormContext<ShopOptionModifyInput>();
  const { field } = useController({ control, name: 'enabled' });
  const submit = useSubmit(ShopOptionModifyControllerInterface);

  return (
    <Checkbox
      name={field.name}
      checked={field.value}
      onChange={field.onChange}
      onBlur={field.onBlur}
      disabled={submit.inProcess}
      label={'Включён'}
      caption={'Разрешить этот способ получения в выбранном магазине.'}
    />
  );
};
