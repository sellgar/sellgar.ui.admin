import React from 'react';
import { useLoaderData } from '@sellgar/app/react';
import { Drawer, Typography } from '@sellgar/kit';

import { CarrierModifyControllerInterface } from '../../classes/controller/carrier-modify/carrier-modify-controller.interface.ts';

import s from './default.module.css';

export const Header: React.FC = () => {
  const data = useLoaderData(CarrierModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <Typography size={'body-m'} weight={'medium'}>
        <h2>{data ? 'Редактировать перевозчика' : 'Новый перевозчик'}</h2>
      </Typography>
      <Drawer.Close />
    </div>
  );
};
