import React from 'react';

import { Typography } from '@sellgar/kit';
import { amountFormat } from '@utils/format';
import type { CartItemEntity } from '@library/domain';

import s from './default.module.css';

interface IProps {
  item: CartItemEntity;
}

export const Calculation: React.FC<IProps> = (props) => (
  <Typography size="caption-l" weight="regular">
    <span className={s.wrapper}>
      {props.item.price
        ? `${amountFormat(props.item.price.value, { hundredthsAfterDecimal: true })} ${props.item.price.currencyCode} × ${props.item.quantity}`
        : `Нет цены × ${props.item.quantity}`}
    </span>
  </Typography>
);
