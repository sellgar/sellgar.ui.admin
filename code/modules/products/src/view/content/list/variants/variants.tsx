import React from 'react';

import * as App from '@sellgar/app/react';
import { Badge } from '@sellgar/kit';
import { Table, type TableColumnRef } from '@sellgar/kit/table';
import type { ProductSummaryEntity } from '@library/domain';
import { statusColorFormat, variantStatusFormat } from '@utils/format';

import { ProductControllerInterface } from '../../../../classes/controller/product/product-controller.interface.ts';

import { Variant } from './variant';

interface IProps {
  product: ProductSummaryEntity;
  productColumnRef: TableColumnRef;
  statusColumnRef: TableColumnRef;
}

const VariantsComponent: React.FC<IProps> = (props) => {
  const controller = App.useController(ProductControllerInterface);

  return (
    <Table
      size={'sm'}
      surface={'embedded'}
      data={{ nodes: props.product.variants }}
      row={{ handlers: { click: ({ row }) => void controller.openVariant(props.product.uuid, row.uuid) } }}
    >
      {({ Column }) => (
        <>
          <Column inherit={props.productColumnRef}>
            {({ Cell }) => (
              <>
                <Cell render={({ row }) => <Variant variant={row} />} />
              </>
            )}
          </Column>
          <Column inherit={props.statusColumnRef}>
            {({ Cell }) => (
              <>
                <Cell
                  render={({ row }) => (
                    <Badge size={'sm'} label={variantStatusFormat(row.status)} color={statusColorFormat(row.status)} />
                  )}
                />
              </>
            )}
          </Column>
          <Column>{({ Cell }) => <Cell />}</Column>
        </>
      )}
    </Table>
  );
};

export const Variants = App.reactive(VariantsComponent);
