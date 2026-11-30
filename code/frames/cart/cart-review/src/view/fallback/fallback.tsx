import React from 'react';

import { Spinner, Typography } from '@sellgar/kit';

import s from './default.module.css';

export const Fallback: React.FC = () => {
  return (
    <div className={s.wrapper} role="status">
      <Spinner />
      <Typography size="caption-l" weight="regular">
        <p className={s.message}>Загрузка корзины…</p>
      </Typography>
    </div>
  );
};
