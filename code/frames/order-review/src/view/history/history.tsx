import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { Badge, Divider, Typography } from '@sellgar/kit';
import {
  amountFormat,
  dateFormat,
  orderOperationFormat,
  orderOperationStateFormat,
  statusColorFormat,
  timeFormat,
} from '@utils/format';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import s from './default.module.css';

export const History: React.FC = () => {
  const order = useLoaderData(OrderReviewControllerInterface);
  return (
    <section className={s.wrapper} aria-labelledby={'order-history-title'}>
      <Typography size={'body-m'} weight={'medium'}>
        <h2 id={'order-history-title'}>История действий</h2>
      </Typography>
      {order.operations.length === 0 ? (
        <Typography size={'body-s'}>
          <p className={s.secondary}>Действий пока нет</p>
        </Typography>
      ) : (
        <ol className={s.history}>
          {order.operations.map((operation) => (
            <li key={operation.uuid}>
              <div className={s.operation}>
                <div className={s.heading}>
                  <Typography size={'body-s'} weight={'medium'}>
                    <p>{orderOperationFormat(operation.kind)}</p>
                  </Typography>
                  <Badge
                    label={orderOperationStateFormat(operation.status, operation.kind, operation.failureCode)}
                    color={statusColorFormat(operation.status)}
                    size={'sm'}
                  />
                </div>
                <Typography size={'body-s'}>
                  <p>{operation.reason}</p>
                </Typography>
                {operation.items.length ? (
                  <Typography size={'caption-l'}>
                    <p>
                      {operation.items
                        .map(
                          (item) =>
                            `${order.snapshot.items.find((line) => line.recordUuid === item.recordUuid)?.productName ?? item.recordUuid}: ${item.quantity}`,
                        )
                        .join('; ')}
                    </p>
                  </Typography>
                ) : null}
                <Typography size={'caption-m'}>
                  <p className={s.secondary}>
                    {dateFormat(operation.createdAt)} {timeFormat(operation.createdAt)} ·{' '}
                    {amountFormat(operation.amount, { hundredthsAfterDecimal: true })} {order.snapshot.currencyCode} ·
                    {operation.actorType === 'customer' ? 'Покупатель' : `Сотрудник ${operation.actorUuid}`}
                  </p>
                </Typography>
                {operation.failureCode ? (
                  <Typography size={'caption-l'}>
                    <p role={'alert'}>Причина: {operation.failureCode}</p>
                  </Typography>
                ) : null}
              </div>
              <Divider />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};
