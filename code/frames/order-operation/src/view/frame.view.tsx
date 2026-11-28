import React from 'react';

import { FrameLayout } from '@library/design';

import { Header } from './header';
import { OperationForm } from './operation-form';

export const FrameView: React.FC = () => (
  <FrameLayout>
    <FrameLayout.Header>
      <Header />
    </FrameLayout.Header>
    <FrameLayout.Content>
      <OperationForm />
    </FrameLayout.Content>
  </FrameLayout>
);
