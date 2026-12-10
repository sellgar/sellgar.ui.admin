import React from 'react';

import { Typography } from '@sellgar/kit';
import { dateFormat, timeFormat } from '@utils/format';

import s from './default.module.scss';

interface IProps {
  value: string;
}

export const DateTime: React.FC<IProps> = (props) => {
  return (
    <time className={s.wrapper} dateTime={props.value}>
      <Typography size="caption-m" weight="medium">
        <span className={s.date}>{dateFormat(props.value)}</span>
      </Typography>
      <Typography size="caption-s" weight="regular">
        <span className={s.time}>{timeFormat(props.value)}</span>
      </Typography>
    </time>
  );
};
