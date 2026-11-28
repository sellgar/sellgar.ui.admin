import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { Drawer, Typography } from '@sellgar/kit';
import { orderOperationFormat } from '@utils/format';

import { OrderOperationControllerInterface } from '../../classes/controller/order-operation/order-operation-controller.interface.ts';

import s from './default.module.css';

export const Header: React.FC = () => {
  const data = useLoaderData(OrderOperationControllerInterface);
  return (
    <div className={s.wrapper}>
      <Typography size={'body-m'} weight={'medium'}>
        <h2>{orderOperationFormat(data.kind)}</h2>
      </Typography>
      <Drawer.Close aria-label={'Закрыть действие с заказом'} />
    </div>
  );
};
