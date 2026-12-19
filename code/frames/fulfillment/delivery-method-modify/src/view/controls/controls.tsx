import React from 'react';
import { useController, useSubmit } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';

import { DeliveryMethodModifyControllerInterface } from '../../classes/controller/delivery-method-modify/delivery-method-modify-controller.interface.ts';

import s from './default.module.css';

export const Controls: React.FC = () => {
  const controller = useController(DeliveryMethodModifyControllerInterface);
  const submit = useSubmit(DeliveryMethodModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <div className={s.button}>
        <Button type={'button'} style={'secondary'} disabled={submit.inProcess} onClick={() => void controller.close()}>
          Отмена
        </Button>
      </div>
      <div className={s.button}>
        <Button type={'submit'} form={'fulfillment-delivery-method-modify'} inProcess={submit.inProcess}>
          Сохранить
        </Button>
      </div>
    </div>
  );
};
