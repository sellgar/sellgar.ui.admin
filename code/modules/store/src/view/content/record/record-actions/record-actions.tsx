import type { StoreAccountingRecordEntity, StoreProductEntity } from '@library/domain';
import { StoreInventoryRoute } from '@library/route-tokens';
import * as App from '@sellgar/app/react';
import { Button } from '@sellgar/kit';
import { StockLineIcon } from '@sellgar/kit/icons';
import { useCellData } from '@sellgar/kit/table';

import React from 'react';

import s from './default.module.css';

interface IProps {
  record: StoreAccountingRecordEntity;
}

export const RecordActions: React.FC<IProps> = (props) => {
  const product = useCellData<StoreProductEntity>().data;
  const navigate = App.useNavigate();

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();
    void navigate.to(StoreInventoryRoute, {
      params: {
        storeProductUuid: product.uuid,
        recordUuid: props.record.uuid,
      },
    });
  };

  return (
    <div className={s.wrapper}>
      <Button.Icon
        type={'button'}
        style={'ghost'}
        size={'xs'}
        leadIcon={<StockLineIcon />}
        aria-label={`Управлять остатками: ${product.productSnapshot?.name ?? 'товар'}, ${props.record.article || 'без артикула'}`}
        onClick={handleClick}
      />
    </div>
  );
};
