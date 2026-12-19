import React from 'react';
import { useLoaderData, useNavigate } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';
import {
  ShopReceivingOptionsRoute,
  ShopReceivingCarriersRoute,
  ShopPickupPointsRoute,
  ShopReviewRoute,
  ShopPickupPointCreateRoute,
} from '@library/route-tokens';
import { ShopPickupPointsControllerInterface } from '../../../classes/controller/shop-pickup-points/shop-pickup-points-controller.interface.ts';
import s from './default.module.css';

export const Actions: React.FC = () => {
  const data = useLoaderData(ShopPickupPointsControllerInterface);
  const navigate = useNavigate();
  return (
    <div className={s.wrapper}>
      <Button
        style={'secondary'}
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
        style={'primary'}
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
      <Button onClick={() => void navigate.to(ShopPickupPointCreateRoute, { params: { shopUuid: data.shop.uuid } })}>
        Добавить точку
      </Button>
    </div>
  );
};
