import React from 'react';

import * as App from '@sellgar/app/react';
import { Badge } from '@sellgar/kit';
import { Table, useColumnRef } from '@sellgar/kit/table';
import { DateTime } from '@library/design';
import { statusColorFormat, variantStatusFormat } from '@utils/format';

import { ProductControllerInterface } from '../../../classes/controller/product/product-controller.interface.ts';

import { Name } from './name';
import { Brand } from './brand';
import { Variants } from './variants';

import s from './default.module.scss';

export const List: React.FC = () => {
  const controller = App.useController(ProductControllerInterface);
  const products = App.useLoaderData(ProductControllerInterface);
  const revalidate = App.useRevalidate();
  const productColumnRef = useColumnRef();
  const statusColumnRef = useColumnRef();

  return (
    <div className={s.wrapper}>
      <Table
        size={'md'}
        loading={revalidate.inProcess}
        lastRowTrigger={
          controller.hasMore && !revalidate.inProcess && !revalidate.error
            ? { onLastRowVisible: () => void revalidate().catch(() => undefined) }
            : undefined
        }
        data={{ nodes: products.items }}
        row={{
          handlers: {
            click: ({ row }) => void controller.open(row.uuid),
          },
        }}
      >
        {({ Column, Expand }) => (
          <>
            <Column columnRef={productColumnRef} resizable={true}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Товар'} />
                  <Cell render={({ row }) => <Name product={row} />} />
                </>
              )}
            </Column>
            <Column columnRef={statusColumnRef}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Состояние'} />
                  <Cell
                    render={({ row }) => (
                      <Badge
                        size={'sm'}
                        label={variantStatusFormat(row.status)}
                        color={statusColorFormat(row.status)}
                      />
                    )}
                  />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Бренд'} />
                  <Cell render={({ row }) => <Brand product={row} />} />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Обновлён'} />
                  <Cell render={({ row }) => <DateTime value={row.updatedAt} />} />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Создан'} />
                  <Cell render={({ row }) => <DateTime value={row.createdAt} />} />
                </>
              )}
            </Column>
            <Expand
              render={({ row }) => (
                <Variants product={row} productColumnRef={productColumnRef} statusColumnRef={statusColumnRef} />
              )}
            />
          </>
        )}
      </Table>
    </div>
  );
};
