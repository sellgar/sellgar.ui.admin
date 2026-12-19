import React from 'react';
import { useLoaderData } from '@sellgar/app/react';
import { PageTitle } from '@library/design';
import { Typography } from '@sellgar/kit';
import { StoreLineIcon } from '@sellgar/kit/icons';
import { ShopReceivingOptionsControllerInterface } from '../../../classes/controller/shop-receiving-options/shop-receiving-options-controller.interface.ts';
import s from './default.module.css';

export const Title: React.FC = () => {
  const data = useLoaderData(ShopReceivingOptionsControllerInterface);
  return (
    <div className={s.wrapper}>
      <PageTitle icon={<StoreLineIcon />}>
        <h2>Способы получения</h2>
      </PageTitle>
      <Typography size={'body-s'}>
        <p className={s.name}>{data.shop.name}</p>
      </Typography>
      <Typography size={'body-s'}>
        <p>Получение бесплатно. Для самовывоза нужна действующая точка; для отправки — разрешённый перевозчик с ПВЗ.</p>
      </Typography>
    </div>
  );
};
