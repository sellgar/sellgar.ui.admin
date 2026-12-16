import type { ProductSummaryEntity } from '@library/domain';
import * as App from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';

import React from 'react';

import s from './default.module.css';

interface IProps {
  product: ProductSummaryEntity;
}

const BrandComponent: React.FC<IProps> = (props) => {
  return (
    <div className={s.wrapper}>
      <Typography size={'caption-l'} weight={'medium'}>
        <p className={s.value}>{props.product.brand.name}</p>
      </Typography>
    </div>
  );
};

export const Brand = App.reactive(BrandComponent);
