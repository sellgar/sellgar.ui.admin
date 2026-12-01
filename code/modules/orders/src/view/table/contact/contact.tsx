import React from 'react';

import { Typography } from '@sellgar/kit';
import type { OrderEntity } from '@library/domain';
import { phoneFormat } from '@utils/format';

import s from './default.module.css';

interface IProps {
  order: OrderEntity;
}

export const Contact: React.FC<IProps> = (props) => (
  <div className={s.wrapper}>
    {props.order.phone ? (
      <Typography size={'caption-l'}>
        <span>{phoneFormat(props.order.phone)}</span>
      </Typography>
    ) : null}
    {props.order.email ? (
      <Typography size={'caption-m'}>
        <span className={s.email} title={props.order.email}>
          {props.order.email}
        </span>
      </Typography>
    ) : null}
    {!props.order.phone && !props.order.email ? (
      <Typography size={'caption-l'}>
        <span className={s.secondary}>—</span>
      </Typography>
    ) : null}
  </div>
);
