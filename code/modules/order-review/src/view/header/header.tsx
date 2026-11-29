import React from 'react';

import { useController, useLoaderData, useRevalidate } from '@sellgar/app/react';
import { Page } from '@library/design';
import { Badge, Button, Typography } from '@sellgar/kit';
import { orderStatusFormat, statusColorFormat } from '@utils/format';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import s from './default.module.css';

export const Header: React.FC = () => {
  const order = useLoaderData(OrderReviewControllerInterface);
  const controller = useController(OrderReviewControllerInterface);
  const revalidate = useRevalidate();
  return (
    <div className={s.wrapper}>
      <div>
        <Page.Header.Title>Заказ</Page.Header.Title>
        <Typography size={'caption-m'}>
          <p className={s.identifier}>{order.externalUuid}</p>
        </Typography>
      </div>
      <div className={s.controls}>
        <Badge label={orderStatusFormat(order.status)} color={statusColorFormat(order.status)} size={'sm'} />
        <Button
          size={'sm'}
          style={'secondary'}
          inProcess={revalidate.inProcess}
          onClick={() => void controller.refresh()}
        >
          Обновить
        </Button>
      </div>
    </div>
  );
};
