import React from 'react';

import { reactive } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import type { ProductSummaryEntity } from '@library/domain';

import s from './default.module.css';

interface IProps {
  variant: ProductSummaryEntity['variants'][number];
}

const VariantComponent: React.FC<IProps> = (props) => {
  return (
    <div className={s.wrapper}>
      <Typography size={'caption-m'} weight={'regular'}>
        <span>{props.variant.name}</span>
      </Typography>
    </div>
  );
};

export const Variant = reactive(VariantComponent);
