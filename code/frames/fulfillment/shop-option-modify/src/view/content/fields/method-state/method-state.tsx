import React from 'react';
import { useLoaderData } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { ShopOptionModifyControllerInterface } from '../../../../classes/controller/shop-option-modify/shop-option-modify-controller.interface.ts';

export const MethodState: React.FC = () => {
  const data = useLoaderData(ShopOptionModifyControllerInterface);
  return (
    <Typography size={'body-s'}>
      <p>
        {data.method.name}
        {data.method.enabled ? '' : ' · способ отключён глобально'}. Получение бесплатно.
      </p>
    </Typography>
  );
};
