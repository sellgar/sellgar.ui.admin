import React from 'react';

import { useController, useLoaderData } from '@sellgar/app/react';
import { Button, Typography } from '@sellgar/kit';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import s from './default.module.css';

export const Actions: React.FC = () => {
  const order = useLoaderData(OrderReviewControllerInterface);
  const controller = useController(OrderReviewControllerInterface);
  const disabled = order.management.inProcess || order.status === 'processing';
  const beforeFulfillment = order.status === 'ready' || order.status === 'paid';
  return (
    <section className={s.wrapper} aria-label={'Действия с заказом'}>
      <div className={s.controls}>
        {beforeFulfillment ? (
          <>
            <Button
              size={'sm'}
              style={'secondary'}
              disabled={disabled}
              onClick={() => void controller.openOperation(order.uuid, order.status === 'ready' ? 'adjust' : 'reduce')}
            >
              {order.status === 'ready' ? 'Скорректировать состав' : 'Оформить отказ'}
            </Button>
            <Button
              size={'sm'}
              style={'secondary'}
              target={'destructive'}
              disabled={disabled}
              onClick={() => void controller.openOperation(order.uuid, 'cancel')}
            >
              Отменить заказ
            </Button>
          </>
        ) : null}
        {order.status === 'paid' ? (
          <Button size={'sm'} disabled={disabled} onClick={() => void controller.openOperation(order.uuid, 'fulfill')}>
            Завершить исполнение
          </Button>
        ) : null}
        {(order.status === 'completed' || order.status === 'partially_returned') &&
        order.management.items.some((item) => item.fulfilledQuantity > item.returnedQuantity) ? (
          <Button
            size={'sm'}
            style={'secondary'}
            disabled={disabled}
            onClick={() => void controller.openOperation(order.uuid, 'return')}
          >
            Оформить возврат
          </Button>
        ) : null}
        {order.management.items.some((item) => item.returnedQuantity > item.restockedQuantity) ? (
          <Button
            size={'sm'}
            style={'secondary'}
            disabled={disabled}
            onClick={() => void controller.openOperation(order.uuid, 'restock')}
          >
            Принять возврат на склад
          </Button>
        ) : null}
        {order.management.refundDueAmount !== '0.00' ? (
          <Button
            size={'sm'}
            style={'secondary'}
            disabled={disabled}
            onClick={() => void controller.openOperation(order.uuid, 'refund')}
          >
            Повторить возврат денег
          </Button>
        ) : null}
      </div>
      {disabled ? (
        <Typography size={'caption-l'}>
          <p role={'status'}>Операция обрабатывается. Состояние обновится автоматически.</p>
        </Typography>
      ) : null}
      {order.failureCode ? (
        <Typography size={'caption-l'}>
          <p role={'alert'}>Операция не завершена: {order.failureCode}. Проверьте историю заказа перед повтором.</p>
        </Typography>
      ) : null}
    </section>
  );
};
