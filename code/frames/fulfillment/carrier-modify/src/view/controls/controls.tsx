import React from 'react';
import { useController, useSubmit, useLoaderData, useNavigate } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';
import { CarrierPickupPointsRoute } from '@library/route-tokens';

import { CarrierModifyControllerInterface } from '../../classes/controller/carrier-modify/carrier-modify-controller.interface.ts';

import s from './default.module.css';

export const Controls: React.FC = () => {
  const controller = useController(CarrierModifyControllerInterface);
  const submit = useSubmit(CarrierModifyControllerInterface);
  const data = useLoaderData(CarrierModifyControllerInterface);
  const navigate = useNavigate();

  return (
    <div className={s.wrapper}>
      <div className={s.button}>
        <Button type={'button'} style={'secondary'} disabled={submit.inProcess} onClick={() => void controller.close()}>
          Отмена
        </Button>
      </div>
      <div className={s.button}>
        <Button type={'submit'} form={'fulfillment-carrier-modify'} inProcess={submit.inProcess}>
          Сохранить
        </Button>
      </div>
      {data ? (
        <div className={s.points}>
          <Button
            type={'button'}
            style={'secondary'}
            disabled={submit.inProcess}
            onClick={() => void navigate.to(CarrierPickupPointsRoute, { params: { carrierUuid: data.uuid } })}
          >
            Пункты выдачи перевозчика
          </Button>
        </div>
      ) : null}
    </div>
  );
};
