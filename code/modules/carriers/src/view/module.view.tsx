import React from 'react';
import { Page } from '@library/design';

import { Header } from './header';
import { Table } from './table';

export const ModuleView: React.FC = () => {
  return (
    <Page>
      <Page.Header>
        <Header />
      </Page.Header>
      <Page.Content>
        <Table />
      </Page.Content>
    </Page>
  );
};
