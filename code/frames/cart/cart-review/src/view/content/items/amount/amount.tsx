import React from 'react';

import { Typography } from '@sellgar/kit';
import { amountFormat } from '@utils/format';

import s from './default.module.css';

interface IProps {
  value: string | null;
  currencyCode: string;
}

export const Amount: React.FC<IProps> = (props) => (
  <Typography size="caption-l" weight="regular">
    <span className={s.wrapper}>
      {props.value === null
        ? 'Не рассчитана'
        : `${amountFormat(props.value, { hundredthsAfterDecimal: true })} ${props.currencyCode}`}
    </span>
  </Typography>
);
