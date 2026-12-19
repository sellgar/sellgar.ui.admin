import React from 'react';
import { useLoaderData, useNavigate, useController, useRevalidate } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { Table as KitTable } from '@sellgar/kit/table';
import { ShopPickupPointModifyRoute } from '@library/route-tokens';
import { ShopPickupPointsControllerInterface } from '../../classes/controller/shop-pickup-points/shop-pickup-points-controller.interface.ts';
import { LoadError } from './load-error';
import s from './default.module.css';

export const Table: React.FC = () => {
  const data = useLoaderData(ShopPickupPointsControllerInterface);
  const navigate = useNavigate();
  const controller = useController(ShopPickupPointsControllerInterface);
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
              void navigate.to(ShopPickupPointModifyRoute, { params: { shopUuid: data.shop.uuid, uuid: row.uuid } }),
          },
        }}
      >
        {({ Column }) => (
          <>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Точка'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.name}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Адрес'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.address.address}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={'var(--numbers-160)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Адрес магазина'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>
                          {!row.address.present
                            ? 'Исключён'
                            : row.address.type !== 'pickup'
                              ? 'Тип изменён'
                              : 'Актуален'}
                        </span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={'var(--numbers-160)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Настройка точки'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.enabled ? 'Включена' : 'Отключена'}</span>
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
