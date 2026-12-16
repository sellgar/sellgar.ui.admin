import React from 'react';

import { Typography } from '@sellgar/kit';
import { dateFormat, timeFormat } from '@utils/format';

import s from './default.module.css';

interface IProps {
  value: string;
}

export const DateTime: React.FC<IProps> = (props) => {
  return (
    <time className={s.wrapper} dateTime={props.value}>
      <Typography size="caption-l" weight="medium">
        <p className={s.date}>{dateFormat(props.value)}</p>
      </Typography>
      <Typography size="caption-m" weight="regular">
        <p className={s.time}>{timeFormat(props.value)}</p>
      </Typography>
    </time>
  );
};
