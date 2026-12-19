import React from 'react';
import { useNavigate, useLoaderData } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';
import { CarriersRoute, CarrierPickupPointCreateRoute } from '@library/route-tokens';
import { CarrierPickupPointsControllerInterface } from '../../../classes/controller/carrier-pickup-points/carrier-pickup-points-controller.interface.ts';

import s from './default.module.css';

export const Actions: React.FC = () => {
  const navigate = useNavigate();
  const data = useLoaderData(CarrierPickupPointsControllerInterface);

  return (
    <div className={s.wrapper}>
      <Button style={'secondary'} onClick={() => void navigate.to(CarriersRoute)}>
        К перевозчикам
      </Button>
      <Button
        onClick={() => void navigate.to(CarrierPickupPointCreateRoute, { params: { carrierUuid: data.carrier.uuid } })}
      >
        Добавить ПВЗ
      </Button>
    </div>
  );
};
