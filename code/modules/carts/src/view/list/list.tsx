import React from 'react';

import { useController, useLoaderData, useNavigate, useRevalidate } from '@sellgar/app/react';
import { Badge, Typography } from '@sellgar/kit';
import { Table } from '@sellgar/kit/table';

import { CartReviewRoute } from '@library/route-tokens';

import { CartControllerInterface } from '../../classes/controller/cart/cart-controller.interface.ts';

import { DateTime } from './date-time';
import { Owner } from './owner';
import { Status } from './status';

import s from './default.module.css';

export const List: React.FC = () => {
  const controller = useController(CartControllerInterface);
  const carts = useLoaderData(CartControllerInterface);
  const revalidate = useRevalidate();
  const navigate = useNavigate();

  return (
    <div className={s.wrapper}>
      <Table
        loading={revalidate.inProcess}
        lastRowTrigger={
          controller.hasMore && !revalidate.inProcess && !revalidate.error
            ? { onLastRowVisible: () => void revalidate().catch(() => undefined) }
            : undefined
        }
        size={'sm'}
        data={{ nodes: carts.items }}
        row={{ handlers: { click: ({ row }) => void navigate.to(CartReviewRoute, { params: { uuid: row.uuid } }) } }}
      >
        {({ Column }) => (
          <>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Магазин'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size="caption-m" weight="regular">
                        <span className={s.value} title={row.shop.name ?? 'Не указан'}>
                          {row.shop.name ?? 'Не указан'}
                        </span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Владелец'} />
                  <Cell render={({ row }) => <Owner owner={row.owner} />} />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Содержимое'} />
                  <Cell
                    render={({ row }) => (
                      <Badge
                        size="sm"
                        color={row.itemsCount === 0 ? 'white-info' : 'blue'}
                        outlined={row.itemsCount === 0}
                        label={row.itemsCount === 0 ? 'Пустая' : 'С товарами'}
                      />
                    )}
                  />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Состояние'} />
                  <Cell render={({ row }) => <Status cart={row} />} />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Обновлена'} />
                  <Cell render={({ row }) => <DateTime value={row.updatedAt} />} />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Создана'} />
                  <Cell render={({ row }) => <DateTime value={row.createdAt} />} />
                </>
              )}
            </Column>
          </>
        )}
      </Table>
      {carts.items.length === 0 ? (
        <Typography size="caption-m" weight="regular">
          <p className={s.empty} role="status">
            Корзины не найдены
          </p>
        </Typography>
      ) : null}
    </div>
  );
};
