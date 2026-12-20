import React from 'react';

import { useController, useSubmit } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';

import { ShopReceivingControllerInterface } from '../../classes/controller/shop-receiving/shop-receiving-controller.interface.ts';
import s from './default.module.css';

export const Controls: React.FC = () => {
  const controller = useController(ShopReceivingControllerInterface);
  const submit = useSubmit(ShopReceivingControllerInterface);

  return (
    <div className={s.wrapper}>
      <Button type={'button'} style={'secondary'} disabled={submit.inProcess} onClick={() => void controller.close()}>
        Отмена
      </Button>
      <Button type={'submit'} form={'shop-receiving'} disabled={controller.requiresReopen} inProcess={submit.inProcess}>
        {controller.awaitingConfirmation ? 'Повторить сохранение' : 'Сохранить'}
      </Button>
    </div>
  );
};
