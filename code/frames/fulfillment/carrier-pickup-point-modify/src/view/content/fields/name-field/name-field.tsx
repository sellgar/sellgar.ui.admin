import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Caption, Field, Label, Input } from '@sellgar/kit';

import { CarrierPickupPointModifyControllerInterface } from '../../../../classes/controller/carrier-pickup-point-modify/carrier-pickup-point-modify-controller.interface.ts';
import type { CarrierPickupPointModifyInput } from '../../../../classes/controller/carrier-pickup-point-modify/input/carrier-pickup-point-modify.input.ts';

import s from './default.module.css';

export const NameField: React.FC = () => {
  const { control } = useFormContext<CarrierPickupPointModifyInput>();
  const {
    field,
    fieldState: { error },
  } = useController({ control, name: 'name' });
  const submit = useSubmit(CarrierPickupPointModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <Field>
        <Field.Label>
          <Label label={'Наименование'} />
        </Field.Label>
        <Field.Content>
          <Input
            {...field}
            aria-label={'Наименование'}
            aria-invalid={Boolean(error)}
            maxLength={256}
            disabled={submit.inProcess}
            size={'md'}
            target={error ? 'destructive' : undefined}
          />
        </Field.Content>
        {error ? (
          <Field.Caption>
            <Caption state={'destructive'} caption={error.message ?? 'Проверьте значение'} />
          </Field.Caption>
        ) : null}
      </Field>
    </div>
  );
};
