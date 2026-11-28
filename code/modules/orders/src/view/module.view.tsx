import React from 'react';

import { Page } from '@library/design';

import { Search } from './search';
import { Table } from './table';

export const ModuleView: React.FC = () => (
  <Page>
    <Page.Header>
      <Page.Header.Title>Заказы</Page.Header.Title>
    </Page.Header>
    <Page.Content>
      <Search />
      <Table />
    </Page.Content>
  </Page>
);
