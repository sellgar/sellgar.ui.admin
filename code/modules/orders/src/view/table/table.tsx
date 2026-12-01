import React from 'react';

import { useController, useLoaderData, useRevalidate } from '@sellgar/app/react';
import { Table as KitTable } from '@sellgar/kit/table';
import { Badge, Typography } from '@sellgar/kit';
import { amountFormat, dateFormat, orderStatusFormat, statusColorFormat, timeFormat } from '@utils/format';

import { OrderControllerInterface } from '../../classes/controller/order/order-controller.interface.ts';

import { Contact } from './contact';

import s from './default.module.css';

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
                      <Typography size={'caption-l'}>
                        <span>
                          {dateFormat(row.createdAt)} {timeFormat(row.createdAt)}
                        </span>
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
                      <Typography size={'caption-l'}>
                        <span className={s.identifier} title={row.externalUuid}>
                          {row.externalUuid}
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
                      <Typography size={'caption-l'}>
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
                  <Cell render={({ row }) => <Contact order={row} />} />
                </>
              )}
            </Column>
            <Column width={180}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Состояние'} />
                  <Cell
                    render={({ row }) => (
                      <Badge label={orderStatusFormat(row.status)} color={statusColorFormat(row.status)} size={'sm'} />
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={160}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Сумма'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'caption-l'}>
                        <span>
                          {amountFormat(row.management.currentTotal, { hundredthsAfterDecimal: true })}{' '}
                          {row.snapshot.currencyCode}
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
    </div>
  );
};
