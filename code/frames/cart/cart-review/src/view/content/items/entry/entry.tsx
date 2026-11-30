import React from 'react';

import { Typography } from '@sellgar/kit';
import type { CartItemEntity } from '@library/domain';

import s from './default.module.css';

interface IProps {
  item: CartItemEntity;
}

export const Entry: React.FC<IProps> = (props) => {
  const item = props.item;
  const message = item.message ?? (item.canCheckout ? null : 'Недоступен к оформлению');

  return (
    <div className={s.wrapper}>
      <Typography size="caption-l" weight="medium">
        <p className={s.name}>{item.productName ?? 'Товар без названия'}</p>
      </Typography>
      {item.variantName || item.clarifications.length > 0 ? (
        <Typography size="caption-l" weight="regular">
          <p className={s.specification}>
            {item.variantName}
            {item.variantName && item.clarifications.length > 0 ? ' · ' : null}
            {item.clarifications.join(' · ')}
          </p>
        </Typography>
      ) : null}
      <Typography size="caption-m" weight="regular">
        <p className={s.article}>Артикул: {item.article ?? 'не указан'}</p>
      </Typography>
      {message ? (
        <Typography size="caption-l" weight="regular">
          <p className={item.canCheckout ? s.article : s.warning}>{message}</p>
        </Typography>
      ) : null}
    </div>
  );
};
