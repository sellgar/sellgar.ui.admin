import React from 'react';

import { useController, useLoaderData, useRevalidate } from '@sellgar/app/react';
import { Table as KitTable } from '@sellgar/kit/table';
import { Badge, Typography } from '@sellgar/kit';
import { amountFormat, orderStatusFormat, statusColorFormat } from '@utils/format';

import { DateTime } from '@library/design';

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
        size={'md'}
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
                  <Cell render={({ row }) => <DateTime value={row.createdAt} />} />
                </>
              )}
            </Column>
            <Column minWidth={200}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Заказ'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'caption-m'}>
                        <span className={s.identifier} title={row.externalUuid}>
                          {row.externalUuid}
                        </span>
                      </Typography>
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
                      <Typography size={'caption-m'} weight={'bold'}>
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
            <Column minWidth={220}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Клиент'} />
                  <Cell
                    render={({ row }) => {
                      const customer = row.owner?.kind === 'user' ? row.owner.user : null;
                      const name = [customer?.surname, customer?.name, customer?.patronymic]
                        .map((part) => part?.trim())
                        .filter(Boolean)
                        .join(' ');

                      return (
                        <Typography size={'caption-m'}>
                          <span>{name || 'Не указано'}</span>
                        </Typography>
                      );
                    }}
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
            <Column minWidth={180}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Магазин'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'caption-m'}>
                        <span>{row.snapshot.shop.name}</span>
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
