import React from 'react';
import { Button } from '@sellgar/kit';
import { useLoaderData, useNavigate } from '@sellgar/app/react';
import { ShopReceivingRoute } from '@library/route-tokens';

import { ShopModifyControllerInterface } from '../../../classes/controller/shop-modify/shop-modify-controller.interface.ts';

export const Relations: React.FC = () => {
  const shop = useLoaderData(ShopModifyControllerInterface);
  const navigate = useNavigate();
  return (
    <Button
      style={'secondary'}
      onClick={() => void navigate.to(ShopReceivingRoute, { params: { shopUuid: shop.uuid } })}
    >
      Способы получения и ПВЗ
    </Button>
  );
};
