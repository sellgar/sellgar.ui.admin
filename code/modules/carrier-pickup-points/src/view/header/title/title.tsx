import React from 'react';
import { PageTitle } from '@library/design';
import { StoreLineIcon } from '@sellgar/kit/icons';
import { useLoaderData } from '@sellgar/app/react';
import { CarrierPickupPointsControllerInterface } from '../../../classes/controller/carrier-pickup-points/carrier-pickup-points-controller.interface.ts';
import { Typography } from '@sellgar/kit';
import s from './default.module.css';

export const Title: React.FC = () => {
  const data = useLoaderData(CarrierPickupPointsControllerInterface);
  return (
    <div className={s.wrapper}>
      <PageTitle icon={<StoreLineIcon />}>
        <h2>Пункты выдачи</h2>
      </PageTitle>
      <Typography size={'body-s'}>
        <p className={s.carrier}>
          {data.carrier.name}
          {data.carrier.enabled ? '' : ' · перевозчик отключён'}
        </p>
      </Typography>
    </div>
  );
};
