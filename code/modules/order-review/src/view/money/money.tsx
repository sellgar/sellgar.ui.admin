import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { Divider, Typography } from '@sellgar/kit';
import { amountFormat } from '@utils/format';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import s from './default.module.css';

export const Money: React.FC = () => {
  const order = useLoaderData(OrderReviewControllerInterface);
  const amounts = [
    ['Текущая сумма', order.management.currentTotal],
    ['Оплачено', order.management.paidAmount],
    ['Возвращено', order.management.refundedAmount],
    ['Возврат обрабатывается', order.management.refundPendingAmount],
    ['Ожидает возврата', order.management.refundDueAmount],
  ];
  return (
    <section aria-label={'Расчёты по заказу'}>
      <Divider />
      <div className={s.wrapper}>
        {amounts.map(([label, amount]) => (
          <div className={s.amount} key={label}>
            <Typography size={'caption-m'}>
              <p className={s.label}>{label}</p>
            </Typography>
            <Typography size={'body-m'} weight={'medium'}>
              <p>
                {amountFormat(amount, { hundredthsAfterDecimal: true })} {order.snapshot.currencyCode}
              </p>
            </Typography>
          </div>
        ))}
      </div>
      <Divider />
    </section>
  );
};
