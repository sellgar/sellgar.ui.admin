import React from 'react';

import { FrameLayout } from '@library/design';

import { Content } from './content';
import { Controls } from './controls';
import { Header } from './header';

export const FrameView: React.FC = () => (
  <FrameLayout>
    <FrameLayout.Header>
      <Header />
    </FrameLayout.Header>
    <FrameLayout.Content>
      <Content />
    </FrameLayout.Content>
    <FrameLayout.Controls>
      <Controls />
    </FrameLayout.Controls>
  </FrameLayout>
);
