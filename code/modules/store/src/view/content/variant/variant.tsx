import type { StoreOfferEntity } from '@library/domain';
import * as App from '@sellgar/app/react';
import { ToolTip, Typography } from '@sellgar/kit';
import { EyeLineIcon, EyeOffLineIcon } from '@sellgar/kit/icons';

import React from 'react';
import cn from 'classnames';

import s from './default.module.css';

interface IProps {
  offer: StoreOfferEntity;
}

const VariantComponent: React.FC<IProps> = (props) => {
  const showingLabel = props.offer.showing ? 'Показ варианта включён' : 'Показ варианта выключен';
  const iconClassName = cn(s.icon, { [s.visible]: props.offer.showing });

  return (
    <div className={s.wrapper}>
      <ToolTip>
        <ToolTip.Trigger
          className={s.showing}
          tabIndex={0}
          aria-label={showingLabel}
          onClick={(event) => event.stopPropagation()}
        >
          <span>
            {props.offer.showing ? (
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
      <Typography size="caption-m" weight="semi-bold">
        <p className={s.name}>{props.offer.variantSnapshot?.name ?? 'Вариант не синхронизирован'}</p>
      </Typography>
    </div>
  );
};

export const Variant = App.reactive(VariantComponent);
