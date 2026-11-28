import React from 'react';

import { Page } from '@library/design';

import { Header } from './header';
import { Contacts } from './contacts';
import { Items } from './items';
import { Money } from './money';
import { Actions } from './actions';
import { History } from './history';

import s from './default.module.css';

export const ModuleView: React.FC = () => (
  <Page>
    <Page.Header>
      <Header />
    </Page.Header>
    <Page.Content>
      <div className={s.wrapper}>
        <Contacts />
        <Money />
        <Actions />
        <Items />
        <History />
      </div>
    </Page.Content>
  </Page>
);
