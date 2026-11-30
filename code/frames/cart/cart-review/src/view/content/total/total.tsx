import React from 'react';

import { Typography } from '@sellgar/kit';
import { amountFormat } from '@utils/format';

import type { CartEntity } from '@library/domain';

import s from './default.module.css';

interface IProps {
  cart: CartEntity;
}

export const Total: React.FC<IProps> = (props) => {
  const cart = props.cart;

  return (
    <div className={s.wrapper}>
      <Typography size="caption-l" weight="regular">
        <p className={s.label}>Сумма корзины</p>
      </Typography>
      <Typography size="body-s" weight="medium">
        <p className={s.value}>
          {cart.itemsTotal === null
            ? 'Не рассчитана'
            : `${amountFormat(cart.itemsTotal, { hundredthsAfterDecimal: true })} ${cart.currencyCode}`}
        </p>
      </Typography>
    </div>
  );
};
