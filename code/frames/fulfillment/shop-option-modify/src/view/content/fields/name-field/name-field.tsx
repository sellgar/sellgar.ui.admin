import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Caption, Field, Label, Input } from '@sellgar/kit';

import { ShopOptionModifyControllerInterface } from '../../../../classes/controller/shop-option-modify/shop-option-modify-controller.interface.ts';
import type { ShopOptionModifyInput } from '../../../../classes/controller/shop-option-modify/input/shop-option-modify.input.ts';

import s from './default.module.css';

export const NameField: React.FC = () => {
  const { control } = useFormContext<ShopOptionModifyInput>();
  const {
    field,
    fieldState: { error },
  } = useController({ control, name: 'name' });
  const submit = useSubmit(ShopOptionModifyControllerInterface);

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
