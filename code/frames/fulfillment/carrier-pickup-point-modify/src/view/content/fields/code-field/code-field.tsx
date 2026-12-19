import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Caption, Field, Label, Input } from '@sellgar/kit';

import { CarrierPickupPointModifyControllerInterface } from '../../../../classes/controller/carrier-pickup-point-modify/carrier-pickup-point-modify-controller.interface.ts';
import type { CarrierPickupPointModifyInput } from '../../../../classes/controller/carrier-pickup-point-modify/input/carrier-pickup-point-modify.input.ts';

import s from './default.module.css';

export const CodeField: React.FC = () => {
  const { control } = useFormContext<CarrierPickupPointModifyInput>();
  const {
    field,
    fieldState: { error },
  } = useController({ control, name: 'code' });
  const submit = useSubmit(CarrierPickupPointModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <Field>
        <Field.Label>
          <Label label={'Код ПВЗ'} />
        </Field.Label>
        <Field.Content>
          <Input
            {...field}
            aria-label={'Код ПВЗ'}
            aria-invalid={Boolean(error)}
            maxLength={128}
            disabled={submit.inProcess}
            autoFocus={true}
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
