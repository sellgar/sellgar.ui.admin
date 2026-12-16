import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { LinkTypography, Typography } from '@sellgar/kit';
import { dateFormat, phoneFormat, timeFormat } from '@utils/format';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import s from './default.module.css';

export const Contacts: React.FC = () => {
  const order = useLoaderData(OrderReviewControllerInterface);
  const customer = order.owner?.kind === 'user' ? order.owner.user : null;
  const name = [customer?.surname, customer?.name, customer?.patronymic]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(' ');

  return (
    <section className={s.wrapper} aria-label={'Сведения о заказе'}>
      <Typography size={'body-s'}>
        <p className={s.customer}>
          Покупатель: <strong>{name || 'Не указано'}</strong>
        </p>
      </Typography>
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
              <a href={`tel:${order.phone}`}>{phoneFormat(order.phone)}</a>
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
        <p>
          Создан {dateFormat(order.createdAt)} {timeFormat(order.createdAt)}
        </p>
      </Typography>
    </section>
  );
};
