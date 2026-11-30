import React from 'react';

import { Badge, Typography } from '@sellgar/kit';
import { dateFormat, timeFormat, statusColorFormat } from '@utils/format';
import type { CartEntity } from '@library/domain';

import s from './default.module.css';

interface IProps {
  cart: CartEntity;
}

export const Details: React.FC<IProps> = (props) => {
  const cart = props.cart;
  const active = cart.closedAt === null;

  return (
    <section className={s.wrapper} aria-label="Сведения о корзине">
      <Typography size="caption-l" weight="medium">
        <h3 className={s.title}>Сведения о корзине</h3>
      </Typography>
      <dl className={s.fields}>
        <div className={s.field}>
          <Typography size="caption-m" weight="regular">
            <dt className={s.label}>Магазин</dt>
          </Typography>
          <Typography size="caption-l" weight="regular">
            <dd className={s.value}>{cart.shop.name ?? 'Не указан'}</dd>
          </Typography>
        </div>
        <div className={s.field}>
          <Typography size="caption-m" weight="regular">
            <dt className={s.label}>Состояние</dt>
          </Typography>
          <dd className={s.value}>
            <Badge
              size="sm"
              color={statusColorFormat(active ? 'active' : 'closed')}
              label={active ? 'Активна' : 'Закрыта'}
            />
          </dd>
        </div>
        <div className={s.field}>
          <Typography size="caption-m" weight="regular">
            <dt className={s.label}>Создана</dt>
          </Typography>
          <Typography size="caption-l" weight="regular">
            <dd className={s.value}>
              <time dateTime={cart.createdAt}>
                {dateFormat(cart.createdAt)} {timeFormat(cart.createdAt)}
              </time>
            </dd>
          </Typography>
        </div>
        <div className={s.field}>
          <Typography size="caption-m" weight="regular">
            <dt className={s.label}>Обновлена</dt>
          </Typography>
          <Typography size="caption-l" weight="regular">
            <dd className={s.value}>
              <time dateTime={cart.updatedAt}>
                {dateFormat(cart.updatedAt)} {timeFormat(cart.updatedAt)}
              </time>
            </dd>
          </Typography>
        </div>
        {cart.closedAt !== null ? (
          <div className={s.field}>
            <Typography size="caption-m" weight="regular">
              <dt className={s.label}>Закрыта</dt>
            </Typography>
            <Typography size="caption-l" weight="regular">
              <dd className={s.value}>
                <time dateTime={cart.closedAt}>
                  {dateFormat(cart.closedAt)} {timeFormat(cart.closedAt)}
                </time>
              </dd>
            </Typography>
          </div>
        ) : null}
      </dl>
    </section>
  );
};
