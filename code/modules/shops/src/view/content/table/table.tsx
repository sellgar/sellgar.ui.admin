import * as Tokens from '@library/route-tokens';
import * as App from '@sellgar/app/react';
import { Table as TableComponent } from '@sellgar/kit/table';

import React from 'react';

import { ShopControllerInterface } from '../../../classes/controller/shop/shop-controller.interface.ts';

import { Name } from './name';
import { Receiving } from './receiving';
import { Inn } from './inn';

import s from './default.module.css';

export const Table: React.FC = () => {
  const controller = App.useController(ShopControllerInterface);
  const shops = App.useLoaderData(ShopControllerInterface);
  const navigate = App.useNavigate();
  const revalidate = App.useRevalidate();

  return (
    <div className={s.wrapper}>
      <TableComponent
        loading={revalidate.inProcess}
        lastRowTrigger={
          controller.hasMore && !revalidate.inProcess && !revalidate.error
            ? { onLastRowVisible: () => void revalidate().catch(() => undefined) }
            : undefined
        }
        size={'lg'}
        data={{ nodes: shops.items }}
        row={{
          handlers: {
            click: ({ row }) => void navigate.to(Tokens.ShopReviewRoute, { params: { uuid: row.uuid } }),
          },
        }}
      >
        {({ Column }) => (
          <>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Название'} />
                  <Cell render={({ row }) => <Name shop={row} />} />
                </>
              )}
            </Column>
            <Column width={'var(--numbers-144)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'ИНН'} />
                  <Cell render={({ row }) => <Inn shop={row} />} />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Получение заказов'} />
                  <Cell render={({ row }) => <Receiving shop={row} />} />
                </>
              )}
            </Column>
          </>
        )}
      </TableComponent>
    </div>
  );
};
