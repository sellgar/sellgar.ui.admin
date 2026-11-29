import React from 'react';

import { useController, useLoaderData, useRevalidate } from '@sellgar/app/react';
import { Button, Typography } from '@sellgar/kit';

import { OrderOperationControllerInterface } from '../../classes/controller/order-operation/order-operation-controller.interface.ts';

import s from './default.module.css';

export const UnavailableOperation: React.FC = () => {
  const data = useLoaderData(OrderOperationControllerInterface);
  const controller = useController(OrderOperationControllerInterface);
  const revalidate = useRevalidate();

  return (
    <div className={s.wrapper}>
      <Typography size={'body-s'}>
        <p role={'status'}>{data.unavailableReason}</p>
      </Typography>
      <div className={s.controls}>
        <Button style={'secondary'} inProcess={revalidate.inProcess} onClick={() => void revalidate()}>
          Обновить состояние
        </Button>
        <Button style={'secondary'} onClick={() => void controller.close()}>
          Вернуться к заказу
        </Button>
      </div>
    </div>
  );
};
