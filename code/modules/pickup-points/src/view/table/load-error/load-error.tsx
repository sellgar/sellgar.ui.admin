import React from 'react';
import { useRevalidate } from '@sellgar/app/react';
import { Button, Typography } from '@sellgar/kit';

import s from './default.module.css';

export const LoadError: React.FC = () => {
  const revalidate = useRevalidate();

  return (
    <div className={s.wrapper} role={'alert'}>
      <Typography size={'body-s'}>
        <p>Не удалось загрузить следующую часть списка.</p>
      </Typography>
      <Button
        style={'secondary'}
        inProcess={revalidate.inProcess}
        onClick={() => void revalidate().catch(() => undefined)}
      >
        Повторить загрузку
      </Button>
    </div>
  );
};
