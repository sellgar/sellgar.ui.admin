import React from 'react';
import { useLoaderData } from '@sellgar/app/react';
import { Drawer, Typography } from '@sellgar/kit';

import { ShopPickupPointModifyControllerInterface } from '../../classes/controller/shop-pickup-point-modify/shop-pickup-point-modify-controller.interface.ts';

import s from './default.module.css';

export const Header: React.FC = () => {
  const data = useLoaderData(ShopPickupPointModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <Typography size={'body-m'} weight={'medium'}>
        <h2>{data ? 'Редактировать пункт выдачи' : 'Новый пункт выдачи'}</h2>
      </Typography>
      <Drawer.Close />
    </div>
  );
};
