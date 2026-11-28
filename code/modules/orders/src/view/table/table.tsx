import React from 'react';

import { useController, useLoaderData, useRevalidate } from '@sellgar/app/react';
import { Table as KitTable } from '@sellgar/kit/table';
import { Badge, Typography } from '@sellgar/kit';
import { orderStatusFormat } from '@utils/format';

import { OrderControllerInterface } from '../../classes/controller/order/order-controller.interface.ts';

import s from './default.module.css';

const DATES = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short' });

export const Table: React.FC = () => {
  const data = useLoaderData(OrderControllerInterface);
  const controller = useController(OrderControllerInterface);
  const revalidate = useRevalidate();
  return (
    <div className={s.wrapper}>
      <KitTable
        data={{ nodes: data.items }}
        size={'lg'}
        loading={revalidate.inProcess}
        lastRowTrigger={
          controller.hasMore && !revalidate.inProcess && !revalidate.error
            ? { onLastRowVisible: () => void revalidate().catch(() => undefined) }
            : undefined
        }
        row={{ handlers: { click: ({ row }) => void controller.open(row.uuid) } }}
      >
        {({ Column }) => (
          <>
            <Column width={160}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Создан'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span>{DATES.format(new Date(row.createdAt))}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column minWidth={200}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Заказ'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.identifier} title={row.uuid}>
                          {row.uuid}
                        </span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column minWidth={180}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Магазин'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span>{row.snapshot.shop.name}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column minWidth={190}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Контакт'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span>{row.phone ?? row.email ?? 'Не указан'}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={180}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Состояние'} />
                  <Cell render={({ row }) => <Badge label={orderStatusFormat(row.status)} size={'sm'} />} />
                </>
              )}
            </Column>
            <Column width={160}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Сумма'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span>
                          {row.management.currentTotal} {row.snapshot.currencyCode}
                        </span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
          </>
        )}
      </KitTable>
      {data.items.length === 0 ? (
        <Typography size={'body-s'}>
          <p role={'status'}>Заказы не найдены</p>
        </Typography>
      ) : null}
    </div>
  );
};
