import React from 'react';
import { useLoaderData } from '@sellgar/app/react';
import { PageTitle } from '@library/design';
import { Typography } from '@sellgar/kit';
import { StoreLineIcon } from '@sellgar/kit/icons';
import { ShopReceivingCarriersControllerInterface } from '../../../classes/controller/shop-receiving-carriers/shop-receiving-carriers-controller.interface.ts';
import s from './default.module.css';

export const Title: React.FC = () => {
  const data = useLoaderData(ShopReceivingCarriersControllerInterface);
  return (
    <div className={s.wrapper}>
      <PageTitle icon={<StoreLineIcon />}>
        <h2>Перевозчики магазина</h2>
      </PageTitle>
      <Typography size={'body-s'}>
        <p className={s.name}>{data.shop.name}</p>
      </Typography>
      <Typography size={'body-s'}>
        <p>Здесь задаются перевозчики, которых можно назначать заказам магазина.</p>
      </Typography>
    </div>
  );
};
