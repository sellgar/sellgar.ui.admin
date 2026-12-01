import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { Divider } from '@sellgar/kit';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import { Amount } from './amount';

import s from './default.module.css';

export const Money: React.FC = () => {
  const order = useLoaderData(OrderReviewControllerInterface);
  const hasPayment = order.management.paidAmount !== '0.00';
  const payable = order.status === 'ready' || order.status === 'processing';
  const amounts = hasPayment
    ? [['Оплачено', order.management.paidAmount]]
    : [[payable ? 'К оплате' : 'Сумма заказа', order.management.currentTotal]];

  if (order.management.refundedAmount !== '0.00') amounts.push(['Возвращено', order.management.refundedAmount]);
  if (order.management.refundPendingAmount !== '0.00') {
    amounts.push(['Возврат в обработке', order.management.refundPendingAmount]);
  }
  if (order.management.refundDueAmount !== '0.00') amounts.push(['Нужно вернуть', order.management.refundDueAmount]);

  return (
    <section className={s.wrapper} aria-label={'Расчёты по заказу'}>
      <Divider />
      <dl className={s.amounts}>
        {amounts.map(([label, amount]) => (
          <Amount key={label} label={label} value={amount} currencyCode={order.snapshot.currencyCode} />
        ))}
      </dl>
      <Divider />
    </section>
  );
};
