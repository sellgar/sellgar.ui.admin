import React from 'react';

import { Typography } from '@sellgar/kit';
import type { CartOwnerEntity } from '@library/domain';

import s from './default.module.css';

interface IProps {
  owner: CartOwnerEntity | null | undefined;
}

export const Owner: React.FC<IProps> = (props) => {
  const user = props.owner?.user;

  return (
    <section className={s.wrapper} aria-label="Покупатель">
      <Typography size="caption-l" weight="medium">
        <h3 className={s.title}>Покупатель</h3>
      </Typography>
      {props.owner?.kind === 'user' && user ? (
        <dl className={s.fields}>
          <div>
            <Typography size="caption-m" weight="regular">
              <dt className={s.label}>Пользователь</dt>
            </Typography>
            <Typography size="caption-l" weight="regular">
              <dd className={s.value}>
                {[user.surname, user.name, user.patronymic].filter(Boolean).join(' ') || 'Имя не указано'}
              </dd>
            </Typography>
          </div>
          <div>
            <Typography size="caption-m" weight="regular">
              <dt className={s.label}>Логин</dt>
            </Typography>
            <Typography size="caption-l" weight="regular">
              <dd className={s.value}>{user.login}</dd>
            </Typography>
          </div>
        </dl>
      ) : (
        <Typography size="caption-l" weight="regular">
          <p className={s.value}>{props.owner?.kind === 'guest' ? 'Гость' : 'Сведения о владельце недоступны'}</p>
        </Typography>
      )}
    </section>
  );
};
