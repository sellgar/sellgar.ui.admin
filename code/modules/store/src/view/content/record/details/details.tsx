import type { StoreAccountingRecordEntity } from '@library/domain';
import * as App from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';

import React from 'react';
import cn from 'classnames';

import s from './default.module.css';

interface IProps {
  record: StoreAccountingRecordEntity;
}

const DetailsComponent: React.FC<IProps> = (props) => {
  const articleClassName = cn(s.article, { [s.secondary]: props.record.clarifications.length > 0 });

  return (
    <div className={s.wrapper}>
      {props.record.clarifications.length > 0 && (
        <Typography size="caption-m" weight="semi-bold">
          <p className={s.values}>
            {props.record.clarifications.map((item) => (
              <span key={item.position}>{item.value}</span>
            ))}
          </p>
        </Typography>
      )}
      <Typography size="caption-m" weight={props.record.clarifications.length ? 'regular' : 'semi-bold'}>
        <p className={articleClassName}>{props.record.article || 'Артикул не указан'}</p>
      </Typography>
    </div>
  );
};

export const Details = App.reactive(DetailsComponent);
