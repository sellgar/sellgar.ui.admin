import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Caption, Field, Label, Input } from '@sellgar/kit';

import { CarrierModifyControllerInterface } from '../../../../classes/controller/carrier-modify/carrier-modify-controller.interface.ts';
import type { CarrierModifyInput } from '../../../../classes/controller/carrier-modify/input/carrier-modify.input.ts';

import s from './default.module.css';

export const NameField: React.FC = () => {
  const { control } = useFormContext<CarrierModifyInput>();
  const {
    field,
    fieldState: { error },
  } = useController({ control, name: 'name' });
  const submit = useSubmit(CarrierModifyControllerInterface);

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
