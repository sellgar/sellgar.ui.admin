import React from 'react';

import { useController, useLoaderData, useSubmit } from '@sellgar/app/react';
import { Form } from '@library/design';
import { amountFormat } from '@utils/format';
import { Button, Field, InputNumeral, Label, Textarea, Typography } from '@sellgar/kit';

import { OrderOperationControllerInterface } from '../../classes/controller/order-operation/order-operation-controller.interface.ts';

import s from './default.module.css';

const LABELS: Readonly<Record<string, string>> = {
  reduce: 'Оставить в заказе',
  fulfill: 'Принято покупателем',
  return: 'Вернуть',
  restock: 'Принять на склад',
};
const HELP: Readonly<Record<string, string>> = {
  reduce: 'Можно уменьшить количество или исключить позицию, указав 0. Цена за единицу остаётся согласованной.',
  cancel: 'Будут отменены все неисполненные позиции. Резерв освободится, оплаченная сумма будет возвращена.',
  fulfill: 'Отметьте фактически принятое количество. Остальное будет отменено с возвратом оплаченной разницы.',
  return: 'Отметьте возвращаемое количество. Возврат денег и физическая приёмка товара — отдельные операции.',
  restock: 'Только фактически полученные товары. Это действие увеличивает остаток на складе.',
  refund: 'Повторим возврат оставшейся суммы. Сумму определяет состояние расчётов заказа.',
};

export const OperationForm: React.FC = () => {
  const data = useLoaderData(OrderOperationControllerInterface);
  const submit = useSubmit(OrderOperationControllerInterface);
  const controller = useController(OrderOperationControllerInterface);
  const [quantities, setQuantities] = React.useState<Record<string, number | undefined>>(() =>
    Object.fromEntries(data.lines.map((line) => [line.recordUuid, line.quantity])),
  );
  const withItems = ['reduce', 'fulfill', 'return', 'restock'].includes(data.kind);
  const execute: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    void submit({
      reason: String(fields.get('reason') ?? ''),
      items: withItems
        ? data.lines.map((line) => ({
            recordUuid: line.recordUuid,
            quantity: quantities[line.recordUuid] ?? Number.NaN,
          }))
        : [],
    });
  };
  return (
    <Form onSubmit={execute}>
      <div className={s.wrapper}>
        <Typography size={'body-s'}>
          <p>{HELP[data.kind]}</p>
        </Typography>
        <Typography size={'caption-l'}>
          <p>
            Сумма заказа: {amountFormat(data.order.management.currentTotal, { hundredthsAfterDecimal: true })}{' '}
            {data.order.snapshot.currencyCode}. Оплачено:{' '}
            {amountFormat(data.order.management.paidAmount, { hundredthsAfterDecimal: true })}{' '}
            {data.order.snapshot.currencyCode}.
          </p>
        </Typography>
        {withItems ? (
          <div>
            <Typography size={'body-s'} weight={'medium'}>
              <p>{LABELS[data.kind]}</p>
            </Typography>
            {data.lines.map((line) => (
              <Form.Fields key={line.recordUuid}>
                <Form.Fields.Field>
                  <Field>
                    <Field.Label>
                      <Label label={line.name} caption={line.details || undefined} />
                    </Field.Label>
                    <Field.Content>
                      <InputNumeral
                        value={quantities[line.recordUuid]}
                        allowDecimal={false}
                        allowNegative={false}
                        maxValue={line.max}
                        required={true}
                        disabled={submit.inProcess}
                        size={'md'}
                        aria-label={`${LABELS[data.kind]}: ${line.name} ${line.details}`}
                        onChange={(_formatted, rawValue) =>
                          setQuantities((previous) => ({ ...previous, [line.recordUuid]: rawValue }))
                        }
                      />
                    </Field.Content>
                    <Field.Caption>
                      <Typography size={'caption-m'}>
                        <p className={s.secondary}>Не более {line.max}</p>
                      </Typography>
                    </Field.Caption>
                  </Field>
                </Form.Fields.Field>
              </Form.Fields>
            ))}
          </div>
        ) : null}
        <Form.Fields>
          <Form.Fields.Field>
            <Field>
              <Field.Label>
                <Label label={'Причина'} />
              </Field.Label>
              <Field.Content>
                <Textarea
                  name={'reason'}
                  required={true}
                  maxLength={512}
                  size={'md'}
                  disabled={submit.inProcess}
                  placeholder={'Например, по просьбе покупателя'}
                />
              </Field.Content>
            </Field>
          </Form.Fields.Field>
        </Form.Fields>
        <div className={s.controls}>
          <Button style={'secondary'} disabled={submit.inProcess} onClick={() => void controller.close()}>
            Назад
          </Button>
          <Button type={'submit'} inProcess={submit.inProcess} disabled={withItems && data.lines.length === 0}>
            Продолжить
          </Button>
        </div>
      </div>
    </Form>
  );
};
