import React from 'react';

import { Typography } from '@sellgar/kit';

import type { CartOwnerEntity } from '@library/domain';

import s from './default.module.css';

interface IProps {
  owner: CartOwnerEntity | null | undefined;
}

export const Owner: React.FC<IProps> = (props) => {
  const user = props.owner?.kind === 'user' ? props.owner.user : null;
  const name = [user?.surname, user?.name, user?.patronymic]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(' ');

  return (
    <div className={s.wrapper}>
      <Typography size="caption-m" weight="regular">
        <p className={s.value}>{name || 'Не указано'}</p>
      </Typography>
    </div>
  );
};
