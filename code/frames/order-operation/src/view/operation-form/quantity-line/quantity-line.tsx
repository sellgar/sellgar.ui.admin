import React from 'react';
import * as ReactHookForm from 'react-hook-form';

import { Caption, Label, QuantityStepper, Typography } from '@sellgar/kit';

import type { OrderOperationLineEntity } from '../../../classes/controller/order-operation/domain/order-operation-line.entity.ts';
import type { OrderOperationInput } from '../../../classes/controller/order-operation/input/order-operation.input.ts';

import s from './default.module.css';

interface IProps {
  line: OrderOperationLineEntity;
  index: number;
  showMaximum: boolean;
}

export const QuantityLine: React.FC<IProps> = (props) => {
  const { control, formState } = ReactHookForm.useFormContext<OrderOperationInput>();
  const { field, fieldState } = ReactHookForm.useController({
    control,
    name: `items.${props.index}.quantity`,
  });
  const error = fieldState.error?.message;
  const errorId = `order-operation-quantity-${props.line.recordUuid}-error`;
  const change = (quantity: number) => {
    if (formState.isSubmitting) return;

    field.onChange(Math.max(0, Math.min(props.line.max, quantity)));
  };

  return (
    <div className={s.wrapper}>
      <div className={s.details}>
        <Label label={props.line.name} caption={props.line.details || undefined} />
        <Typography size={'caption-m'}>
          <p className={s.secondary}>{props.showMaximum ? `Не более ${props.line.max}` : '0 — исключить из заказа'}</p>
        </Typography>
        {error ? (
          <div id={errorId} role={'alert'}>
            <Caption state={'destructive'} caption={error} />
          </div>
        ) : null}
      </div>
      <div
        role={'spinbutton'}
        ref={field.ref}
        tabIndex={formState.isSubmitting ? -1 : 0}
        aria-label={`Количество: ${props.line.name} ${props.line.details}`}
        aria-valuenow={field.value}
        aria-valuemin={0}
        aria-valuemax={props.line.max}
        aria-disabled={formState.isSubmitting}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onBlur={field.onBlur}
        onKeyDown={(event) => {
          if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault();
            change(field.value + (event.key === 'ArrowUp' ? 1 : -1));
          }
        }}
      >
        <QuantityStepper
          size={'md'}
          outline={true}
          value={field.value}
          leftActionDisabled={formState.isSubmitting || field.value <= 0}
          rightActionDisabled={formState.isSubmitting || field.value >= props.line.max}
          onLeftActionClick={() => change(field.value - 1)}
          onRightActionClick={() => change(field.value + 1)}
        />
      </div>
    </div>
  );
};
