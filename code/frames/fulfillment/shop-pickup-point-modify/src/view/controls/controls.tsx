import React from 'react';
import { useController, useSubmit } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';

import { ShopPickupPointModifyControllerInterface } from '../../classes/controller/shop-pickup-point-modify/shop-pickup-point-modify-controller.interface.ts';

import s from './default.module.css';

export const Controls: React.FC = () => {
  const controller = useController(ShopPickupPointModifyControllerInterface);
  const submit = useSubmit(ShopPickupPointModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <div className={s.button}>
        <Button type={'button'} style={'secondary'} disabled={submit.inProcess} onClick={() => void controller.close()}>
          Отмена
        </Button>
      </div>
      <div className={s.button}>
        <Button type={'submit'} form={'fulfillment-shop-pickup-point-modify'} inProcess={submit.inProcess}>
          Сохранить
        </Button>
      </div>
    </div>
  );
};
