import React from 'react';
import * as ReactHookForm from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { useController, useLoaderData, useSubmit } from '@sellgar/app/react';
import { Form } from '@library/design';
import { amountFormat } from '@utils/format';
import { Button, Caption, Typography } from '@sellgar/kit';

import { OrderOperationControllerInterface } from '../../classes/controller/order-operation/order-operation-controller.interface.ts';
import type { OrderOperationInput } from '../../classes/controller/order-operation/input/order-operation.input.ts';

import { createSchema } from './form.schema';
import { QuantityLine } from './quantity-line';
import { ReasonField } from './reason-field';

import s from './default.module.css';

const LABELS: Readonly<Record<string, string>> = {
  adjust: 'В заказе после сохранения',
  reduce: 'Оставить в заказе',
  fulfill: 'Принято покупателем',
  return: 'Вернуть',
  restock: 'Принять на склад',
};
const HELP: Readonly<Record<string, string>> = {
  adjust:
    'Измените количество или исключите позицию, указав 0. Доступность проверяется при сохранении. Цена за единицу остаётся согласованной. После успешного сохранения на оплату будет 24 часа.',
  reduce:
    'Укажите количество, которое останется в заказе. Исключённые товары снимутся с резерва, оплаченная разница будет возвращена. Для увеличения количества оформляется новый заказ.',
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
  const withItems = ['adjust', 'reduce', 'fulfill', 'return', 'restock'].includes(data.kind);
  const form = ReactHookForm.useForm<OrderOperationInput>({
    defaultValues: {
      reason: '',
      items: withItems ? data.lines.map((line) => ({ recordUuid: line.recordUuid, quantity: line.quantity })) : [],
    },
    resolver: yupResolver(createSchema(data)),
  });
  const itemsError = form.formState.errors.items;
  const selectionError = itemsError?.root?.message ?? itemsError?.message;

  return (
    <ReactHookForm.FormProvider {...form}>
      <Form noValidate={true} onSubmit={form.handleSubmit(submit)}>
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
            <div className={s.lines}>
              <Typography size={'body-s'} weight={'medium'}>
                <p>{LABELS[data.kind]}</p>
              </Typography>
              {data.lines.map((line, index) => (
                <QuantityLine key={line.recordUuid} line={line} index={index} showMaximum={data.kind !== 'adjust'} />
              ))}
              {selectionError ? (
                <div role={'alert'}>
                  <Caption state={'destructive'} caption={selectionError} />
                </div>
              ) : null}
            </div>
          ) : null}
          <Form.Fields>
            <Form.Fields.Field>
              <ReasonField />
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
    </ReactHookForm.FormProvider>
  );
};
