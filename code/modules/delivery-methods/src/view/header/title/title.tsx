import React from 'react';
import { PageTitle } from '@library/design';
import { StoreLineIcon } from '@sellgar/kit/icons';

export const Title: React.FC = () => {
  return (
    <PageTitle icon={<StoreLineIcon />}>
      <h2>Способы получения</h2>
    </PageTitle>
  );
};
