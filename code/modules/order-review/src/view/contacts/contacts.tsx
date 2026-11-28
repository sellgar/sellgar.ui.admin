import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { LinkTypography, Typography } from '@sellgar/kit';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import s from './default.module.css';

const DATES = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeStyle: 'short' });

export const Contacts: React.FC = () => {
  const order = useLoaderData(OrderReviewControllerInterface);
  return (
    <section className={s.wrapper} aria-label={'Сведения о заказе'}>
      <Typography size={'body-s'}>
        <p>
          Магазин: <strong>{order.snapshot.shop.name}</strong>
        </p>
      </Typography>
      <Typography size={'body-s'}>
        <p>
          Телефон:{' '}
          {order.phone ? (
            <LinkTypography>
              <a href={`tel:${order.phone}`}>{order.phone}</a>
            </LinkTypography>
          ) : (
            'Не указан'
          )}
        </p>
      </Typography>
      <Typography size={'body-s'}>
        <p>
          Email:{' '}
          {order.email ? (
            <LinkTypography>
              <a href={`mailto:${order.email}`}>{order.email}</a>
            </LinkTypography>
          ) : (
            'Не указан'
          )}
        </p>
      </Typography>
      <Typography size={'caption-l'}>
        <p>Создан {DATES.format(new Date(order.createdAt))}</p>
      </Typography>
    </section>
  );
};
