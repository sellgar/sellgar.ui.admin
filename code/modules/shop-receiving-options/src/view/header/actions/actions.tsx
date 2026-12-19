import React from 'react';
import { useLoaderData, useNavigate } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';
import {
  ShopReceivingOptionsRoute,
  ShopReceivingCarriersRoute,
  ShopPickupPointsRoute,
  ShopReviewRoute,
} from '@library/route-tokens';
import { ShopReceivingOptionsControllerInterface } from '../../../classes/controller/shop-receiving-options/shop-receiving-options-controller.interface.ts';
import s from './default.module.css';

export const Actions: React.FC = () => {
  const data = useLoaderData(ShopReceivingOptionsControllerInterface);
  const navigate = useNavigate();
  return (
    <div className={s.wrapper}>
      <Button
        style={'primary'}
        onClick={() => void navigate.to(ShopReceivingOptionsRoute, { params: { shopUuid: data.shop.uuid } })}
      >
        Способы
      </Button>
      <Button
        style={'secondary'}
        onClick={() => void navigate.to(ShopReceivingCarriersRoute, { params: { shopUuid: data.shop.uuid } })}
      >
        Перевозчики
      </Button>
      <Button
        style={'secondary'}
        onClick={() => void navigate.to(ShopPickupPointsRoute, { params: { shopUuid: data.shop.uuid } })}
      >
        Самовывоз
      </Button>
      <Button
        style={'secondary'}
        onClick={() => void navigate.to(ShopReviewRoute, { params: { uuid: data.shop.uuid } })}
      >
        Магазин
      </Button>
    </div>
  );
};
