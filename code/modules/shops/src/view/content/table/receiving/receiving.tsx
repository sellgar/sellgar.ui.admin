import React from 'react';
import { useNavigate } from '@sellgar/app/react';
import { Button, Typography } from '@sellgar/kit';
import { ShopReceivingRoute } from '@library/route-tokens';

import type { ShopListItemData } from '../../../../classes/controller/shop/data/shop-list-item.data.ts';

import s from './default.module.css';

interface IProps {
  shop: ShopListItemData;
}

export const Receiving: React.FC<IProps> = (props) => {
  const navigate = useNavigate();
  return (
    <div className={s.wrapper}>
      {props.shop.receiving?.ready ? (
        <Typography size={'body-s'}>
          <p>
            Способы: {props.shop.receiving.methodNames.join(', ') || 'не подключены'}
            {props.shop.receiving.methodCount > 3 ? ` и ещё ${props.shop.receiving.methodCount - 3}` : ''}
          </p>
          <p>
            ПВЗ: {props.shop.receiving.pointNames.join(', ') || 'не подключены'}
            {props.shop.receiving.pointCount > 3 ? ` и ещё ${props.shop.receiving.pointCount - 3}` : ''}
          </p>
        </Typography>
      ) : (
        <Typography size={'body-s'}>
          <p>{props.shop.receiving ? 'Настройки ещё синхронизируются' : 'Не удалось загрузить настройки'}</p>
        </Typography>
      )}
      <Button
        style={'secondary'}
        onClick={() => void navigate.to(ShopReceivingRoute, { params: { shopUuid: props.shop.uuid } })}
      >
        Настроить получение
      </Button>
    </div>
  );
};
