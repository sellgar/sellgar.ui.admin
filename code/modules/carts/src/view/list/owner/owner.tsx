import React from 'react';
import { Typography } from '@sellgar/kit';
import type { CartOwnerEntity } from '@library/domain';
import s from './default.module.css';

interface IProps {
  owner: CartOwnerEntity | null | undefined;
}

export const Owner: React.FC<IProps> = (props) => {
  const user = props.owner?.kind === 'user' ? props.owner.user : null;
  const missing = !user && props.owner?.kind !== 'guest';
  const name = user ? [user.surname, user.name, user.patronymic].filter(Boolean).join(' ') : '';
  return (
    <div className={s.wrapper}>
      <Typography size="caption-m" weight="regular">
        <p className={missing ? s.missing : s.value} title={missing ? 'Нет сведений о владельце' : undefined}>
          {user ? name || user.login : props.owner?.kind === 'guest' ? 'Гость' : '—'}
        </p>
      </Typography>
      {user && name ? (
        <Typography size="caption-m" weight="regular">
          <p className={s.login}>{user.login}</p>
        </Typography>
      ) : null}
    </div>
  );
};
