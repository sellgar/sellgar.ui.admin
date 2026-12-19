import { ShopReceivingOptionsRoute } from '@library/route-tokens';
import { useController, useLoaderData, useNavigate } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';

import React from 'react';

import { ShopModifyControllerInterface } from '../../../../classes/controller/shop-modify/shop-modify-controller.interface.ts';

import s from './default.module.css';

export const Controls: React.FC = () => {
  const data = useLoaderData(ShopModifyControllerInterface);
  const navigate = useNavigate();
  const controller = useController(ShopModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <Button
        type={'button'}
        style={'secondary'}
        onClick={() => void navigate.to(ShopReceivingOptionsRoute, { params: { shopUuid: data.uuid } })}
      >
        Получение
      </Button>
      <Button type={'button'} style={'primary'} onClick={() => controller.toModify(data.uuid)}>
        Редактировать
      </Button>
    </div>
  );
};
