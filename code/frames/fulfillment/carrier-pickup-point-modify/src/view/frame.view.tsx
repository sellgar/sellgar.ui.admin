import React from 'react';
import { FrameLayout } from '@library/design';

import { Header } from './header';
import { Content } from './content';
import { Controls } from './controls';

export const FrameView: React.FC = () => {
  return (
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
};
