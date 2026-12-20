import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { Drawer, Typography } from '@sellgar/kit';

import { ShopReceivingControllerInterface } from '../../classes/controller/shop-receiving/shop-receiving-controller.interface.ts';
import s from './default.module.css';

export const Header: React.FC = () => {
  const { shop } = useLoaderData(ShopReceivingControllerInterface);

  return (
    <div className={s.wrapper}>
      <Typography size={'body-m'} weight={'medium'}>
        <h2>Получение · {shop.name}</h2>
      </Typography>
      <Drawer.Close />
    </div>
  );
};
