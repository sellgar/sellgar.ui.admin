import React from 'react';
import { useController, useSubmit } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';

import { CarrierPickupPointModifyControllerInterface } from '../../classes/controller/carrier-pickup-point-modify/carrier-pickup-point-modify-controller.interface.ts';

import s from './default.module.css';

export const Controls: React.FC = () => {
  const controller = useController(CarrierPickupPointModifyControllerInterface);
  const submit = useSubmit(CarrierPickupPointModifyControllerInterface);

  return (
    <div className={s.wrapper}>
      <div className={s.button}>
        <Button type={'button'} style={'secondary'} disabled={submit.inProcess} onClick={() => void controller.close()}>
          Отмена
        </Button>
      </div>
      <div className={s.button}>
        <Button type={'submit'} form={'fulfillment-carrier-pickup-point-modify'} inProcess={submit.inProcess}>
          Сохранить
        </Button>
      </div>
    </div>
  );
};
