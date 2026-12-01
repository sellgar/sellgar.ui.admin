import React from 'react';

import { FrameLayout } from '@library/design';

import { Header } from './header';
import { Contacts } from './contacts';
import { Items } from './items';
import { Money } from './money';
import { Actions } from './actions';
import { History } from './history';

import s from './default.module.css';

export const FrameView: React.FC = () => (
  <FrameLayout>
    <FrameLayout.Header>
      <Header />
    </FrameLayout.Header>
    <FrameLayout.Content>
      <div className={s.wrapper}>
        <Contacts />
        <Money />
        <Actions />
        <Items />
        <History />
      </div>
    </FrameLayout.Content>
  </FrameLayout>
);
