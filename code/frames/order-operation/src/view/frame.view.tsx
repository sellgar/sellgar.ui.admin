import React from 'react';

import { useLoaderData } from '@sellgar/app/react';

import { FrameLayout } from '@library/design';

import { OrderOperationControllerInterface } from '../classes/controller/order-operation/order-operation-controller.interface.ts';

import { Header } from './header';
import { OperationForm } from './operation-form';
import { UnavailableOperation } from './unavailable-operation';

export const FrameView: React.FC = () => {
  const data = useLoaderData(OrderOperationControllerInterface);

  return (
    <FrameLayout>
      <FrameLayout.Header>
        <Header />
      </FrameLayout.Header>
      <FrameLayout.Content>
        {data.unavailableReason ? <UnavailableOperation /> : <OperationForm key={data.order.version} />}
      </FrameLayout.Content>
    </FrameLayout>
  );
};
