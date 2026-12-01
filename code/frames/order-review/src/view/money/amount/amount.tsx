import React from 'react';

import { Typography } from '@sellgar/kit';
import { amountFormat } from '@utils/format';

import s from './default.module.css';

interface IProps {
  label: string;
  value: string;
  currencyCode: string;
}

export const Amount: React.FC<IProps> = (props) => (
  <div className={s.wrapper}>
    <Typography size={'body-s'}>
      <dt className={s.label}>{props.label}</dt>
    </Typography>
    <Typography size={'body-s'} weight={'medium'}>
      <dd className={s.value}>
        {amountFormat(props.value, { hundredthsAfterDecimal: true })} {props.currencyCode}
      </dd>
    </Typography>
  </div>
);
