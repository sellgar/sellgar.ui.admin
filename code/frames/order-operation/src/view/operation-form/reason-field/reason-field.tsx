import React from 'react';
import * as ReactHookForm from 'react-hook-form';

import { Caption, Field, Label, Textarea } from '@sellgar/kit';

import type { OrderOperationInput } from '../../../classes/controller/order-operation/input/order-operation.input.ts';

export const ReasonField: React.FC = () => {
  const {
    register,
    formState: { errors, isSubmitting },
  } = ReactHookForm.useFormContext<OrderOperationInput>();
  const error = errors.reason?.message;

  return (
    <Field>
      <Field.Label>
        <Label label={'Причина'} />
      </Field.Label>
      <Field.Content>
        <Textarea
          {...register('reason')}
          size={'md'}
          disabled={isSubmitting}
          target={error ? 'destructive' : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'order-operation-reason-error' : undefined}
          placeholder={'Например, по просьбе покупателя'}
        />
      </Field.Content>
      {error ? (
        <Field.Caption>
          <div id={'order-operation-reason-error'} role={'alert'}>
            <Caption state={'destructive'} caption={error} />
          </div>
        </Field.Caption>
      ) : null}
    </Field>
  );
};
