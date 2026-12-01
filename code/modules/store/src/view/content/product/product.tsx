import type { StoreProductEntity } from '@library/domain';
import * as App from '@sellgar/app/react';
import { ToolTip, Typography } from '@sellgar/kit';
import { EyeLineIcon, EyeOffLineIcon } from '@sellgar/kit/icons';

import React from 'react';
import cn from 'classnames';

import s from './default.module.css';

interface IProps {
  product: StoreProductEntity;
}

const ProductComponent: React.FC<IProps> = (props) => {
  const showingLabel = props.product.showing ? 'Показ товара включён' : 'Показ товара выключен';
  const iconClassName = cn(s.icon, { [s.visible]: props.product.showing });

  return (
    <div className={s.wrapper}>
      <div className={s.heading}>
        <ToolTip>
          <ToolTip.Trigger
            className={s.showing}
            tabIndex={0}
            aria-label={showingLabel}
            onClick={(event) => event.stopPropagation()}
          >
            <span>
              {props.product.showing ? (
                <EyeLineIcon className={iconClassName} />
              ) : (
                <EyeOffLineIcon className={iconClassName} />
              )}
            </span>
          </ToolTip.Trigger>
          <ToolTip.Content>
            <ToolTip.Content.Label>{showingLabel}</ToolTip.Content.Label>
          </ToolTip.Content>
        </ToolTip>
        <Typography size="caption-m" weight="bold">
          <p className={s.name}>{props.product.productSnapshot?.name ?? 'Товар не синхронизирован'}</p>
        </Typography>
      </div>
      <Typography size="caption-m" weight="regular">
        <p className={s.shop}>{props.product.shopSnapshot?.name ?? 'Магазин не синхронизирован'}</p>
      </Typography>
    </div>
  );
};

export const Product = App.reactive(ProductComponent);
