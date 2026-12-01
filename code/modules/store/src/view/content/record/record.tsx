import type { StoreAccountingRecordEntity } from '@library/domain';

import React from 'react';

import { Details } from './details';
import { RecordActions } from './record-actions';

import s from './default.module.css';

interface IProps {
  record: StoreAccountingRecordEntity;
}

export const Record: React.FC<IProps> = (props) => (
  <div className={s.wrapper}>
    <Details record={props.record} />
    <RecordActions record={props.record} />
  </div>
);
