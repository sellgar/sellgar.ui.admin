import type { StoreAccountingRecordEntity } from '@library/domain';
import * as App from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { amountFormat } from '@utils/format';

import React from 'react';

import s from './default.module.css';

interface IProps {
  record: StoreAccountingRecordEntity;
}

const PriceComponent: React.FC<IProps> = (props) => {
  const price = props.record.currentPrice;

  return (
    <div className={s.wrapper}>
      <Typography size="caption-m" weight="medium">
        <p className={s.value}>
          {price ? `${amountFormat(price.value, { hundredthsAfterDecimal: true })} ${price.currency.value}` : '—'}
        </p>
      </Typography>
    </div>
  );
};

export const Price = App.reactive(PriceComponent);
