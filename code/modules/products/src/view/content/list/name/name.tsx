import React from 'react';

import * as App from '@sellgar/app/react';
import { Badge, Button, Typography } from '@sellgar/kit';
import { ArrowDownSLineIcon, ArrowUpSLineIcon } from '@sellgar/kit/icons';
import { useRowExpanded } from '@sellgar/kit/table';
import type { ProductSummaryEntity } from '@library/domain';

import s from './default.module.css';

interface IProps {
  product: ProductSummaryEntity;
}

const NameComponent: React.FC<IProps> = (props) => {
  const expansion = useRowExpanded();
  const count = props.product.variants.length;

  const handleToggle: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();
    expansion.onToggle();
  };

  return (
    <div className={s.wrapper}>
      {count > 0 && (
        <Button.Icon
          type={'button'}
          style={'secondary'}
          size={'xs'}
          leadIcon={expansion.expanded ? <ArrowUpSLineIcon /> : <ArrowDownSLineIcon />}
          aria-label={`${expansion.expanded ? 'Скрыть' : 'Показать'} варианты товара «${props.product.name}»`}
          aria-expanded={expansion.expanded}
          onClick={handleToggle}
        />
      )}
      <Typography size={'caption-m'} weight={'medium'}>
        <span>{props.product.name}</span>
      </Typography>
      <Badge size={'sm'} label={count} color={'surface'} stroke={true} />
    </div>
  );
};

export const Name = App.reactive(NameComponent);
