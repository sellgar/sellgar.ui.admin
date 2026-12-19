import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit, useLoaderData } from '@sellgar/app/react';
import { Caption, Field, Label, Input } from '@sellgar/kit';

import { CarrierModifyControllerInterface } from '../../../../classes/controller/carrier-modify/carrier-modify-controller.interface.ts';
import type { CarrierModifyInput } from '../../../../classes/controller/carrier-modify/input/carrier-modify.input.ts';

import s from './default.module.css';

export const CodeField: React.FC = () => {
  const { control } = useFormContext<CarrierModifyInput>();
  const {
    field,
    fieldState: { error },
  } = useController({ control, name: 'code' });
  const submit = useSubmit(CarrierModifyControllerInterface);
  const data = useLoaderData(CarrierModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <Field>
        <Field.Label>
          <Label label={'Код перевозчика'} />
        </Field.Label>
        <Field.Content>
          <Input
            {...field}
            aria-label={'Код перевозчика'}
            aria-invalid={Boolean(error)}
            maxLength={64}
            disabled={submit.inProcess}
            readOnly={Boolean(data)}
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
