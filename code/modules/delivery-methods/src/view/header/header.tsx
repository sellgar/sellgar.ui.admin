import React from 'react';
import { PageTitle } from '@library/design';
import { ShoppingBag3LineIcon } from '@sellgar/kit/icons';

export const Header: React.FC = () => {
  return (
    <PageTitle icon={<ShoppingBag3LineIcon />}>
      <h2>Способы получения</h2>
    </PageTitle>
  );
};
