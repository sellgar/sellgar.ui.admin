import React from 'react';
import { useNavigate } from '@sellgar/app/react';
import { Button } from '@sellgar/kit';
import { PickupPointCreateRoute } from '@library/route-tokens';

import s from './default.module.css';

export const Actions: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={s.wrapper}>
      <Button onClick={() => void navigate.to(PickupPointCreateRoute)}>Добавить пункт выдачи</Button>
    </div>
  );
};
