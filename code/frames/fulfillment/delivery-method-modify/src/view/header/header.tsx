import React from 'react';
import { useLoaderData } from '@sellgar/app/react';
import { DeliveryMethodModifyControllerInterface } from '../../classes/controller/delivery-method-modify/delivery-method-modify-controller.interface.ts';
import { Drawer, Typography } from '@sellgar/kit';

import s from './default.module.css';

export const Header: React.FC = () => {
  const data = useLoaderData(DeliveryMethodModifyControllerInterface);
  return (
    <div className={s.wrapper}>
      <Typography size={'body-m'} weight={'medium'}>
        <h2>{data ? 'Редактировать способ получения' : 'Новый способ получения'}</h2>
      </Typography>
      <Drawer.Close />
    </div>
  );
};
