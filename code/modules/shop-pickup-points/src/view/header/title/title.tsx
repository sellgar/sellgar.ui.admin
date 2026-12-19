import React from 'react';
import { useLoaderData } from '@sellgar/app/react';
import { PageTitle } from '@library/design';
import { Typography } from '@sellgar/kit';
import { StoreLineIcon } from '@sellgar/kit/icons';
import { ShopPickupPointsControllerInterface } from '../../../classes/controller/shop-pickup-points/shop-pickup-points-controller.interface.ts';
import s from './default.module.css';

export const Title: React.FC = () => {
  const data = useLoaderData(ShopPickupPointsControllerInterface);
  return (
    <div className={s.wrapper}>
      <PageTitle icon={<StoreLineIcon />}>
        <h2>Точки самовывоза</h2>
      </PageTitle>
      <Typography size={'body-s'}>
        <p className={s.name}>{data.shop.name}</p>
      </Typography>
      <Typography size={'body-s'}>
        <p>Адреса редактируются в карточке магазина. Для использования точки нужен актуальный адрес самовывоза.</p>
      </Typography>
    </div>
  );
};
