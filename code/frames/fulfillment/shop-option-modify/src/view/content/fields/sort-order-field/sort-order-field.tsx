import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useSubmit } from '@sellgar/app/react';
import { Caption, Field, Label, Input } from '@sellgar/kit';

import { ShopOptionModifyControllerInterface } from '../../../../classes/controller/shop-option-modify/shop-option-modify-controller.interface.ts';
import type { ShopOptionModifyInput } from '../../../../classes/controller/shop-option-modify/input/shop-option-modify.input.ts';

import s from './default.module.css';

export const SortOrderField: React.FC = () => {
  const { control } = useFormContext<ShopOptionModifyInput>();
  const {
    field,
    fieldState: { error },
  } = useController({ control, name: 'sortOrder' });
  const submit = useSubmit(ShopOptionModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <Field>
        <Field.Label>
          <Label label={'Порядок показа'} />
        </Field.Label>
        <Field.Content>
          <Input
            {...field}
            aria-label={'Порядок показа'}
            aria-invalid={Boolean(error)}
            type={'number'}
            min={0}
            max={2147483647}
            step={1}
            disabled={submit.inProcess}
            autoFocus={false}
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
