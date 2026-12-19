import React from 'react';
import { useLoaderData, useNavigate, useController, useRevalidate } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { Table as KitTable } from '@sellgar/kit/table';
import { ShopCarrierModifyRoute } from '@library/route-tokens';
import { ShopReceivingCarriersControllerInterface } from '../../classes/controller/shop-receiving-carriers/shop-receiving-carriers-controller.interface.ts';
import { LoadError } from './load-error';
import s from './default.module.css';

export const Table: React.FC = () => {
  const data = useLoaderData(ShopReceivingCarriersControllerInterface);
  const navigate = useNavigate();
  const controller = useController(ShopReceivingCarriersControllerInterface);
  const revalidate = useRevalidate();
  return (
    <div className={s.wrapper}>
      <KitTable
        loading={revalidate.inProcess}
        lastRowTrigger={
          controller.hasMore && !revalidate.inProcess && !revalidate.error
            ? { onLastRowVisible: () => void revalidate().catch(() => undefined) }
            : undefined
        }
        size={'lg'}
        data={{ nodes: data.page.items }}
        row={{
          handlers: {
            click: ({ row }) =>
              void navigate.to(ShopCarrierModifyRoute, {
                params: { shopUuid: data.shop.uuid, carrierUuid: row.carrier.uuid },
              }),
          },
        }}
      >
        {({ Column }) => (
          <>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Код'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.carrier.code}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Перевозчик'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.carrier.name}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={'var(--numbers-160)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Глобально'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.carrier.enabled ? 'Включён' : 'Отключён'}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={'var(--numbers-160)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'В магазине'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>
                          {row.setting ? (row.setting.enabled ? 'Разрешён' : 'Отключён') : 'Не подключён'}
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
      {revalidate.error ? <LoadError /> : null}
    </div>
  );
};
