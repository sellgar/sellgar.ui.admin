import React from 'react';
import { useLoaderData } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { ShopCarrierModifyControllerInterface } from '../../../../classes/controller/shop-carrier-modify/shop-carrier-modify-controller.interface.ts';
export const CarrierInfo: React.FC = () => {
  const data = useLoaderData(ShopCarrierModifyControllerInterface);
  return (
    <Typography size={'body-m'}>
      <p>
        {data.carrier.name}
        {data.carrier.enabled ? '' : ' · отключён глобально'}
      </p>
    </Typography>
  );
};
