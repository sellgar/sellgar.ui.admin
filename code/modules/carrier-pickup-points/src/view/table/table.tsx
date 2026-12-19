import React from 'react';
import { useLoaderData, useNavigate, useController, useRevalidate } from '@sellgar/app/react';
import { Badge, Typography } from '@sellgar/kit';
import { Table as KitTable } from '@sellgar/kit/table';
import { CarrierPickupPointModifyRoute } from '@library/route-tokens';

import { CarrierPickupPointsControllerInterface } from '../../classes/controller/carrier-pickup-points/carrier-pickup-points-controller.interface.ts';
import { LoadError } from './load-error';

import s from './default.module.css';

export const Table: React.FC = () => {
  const data = useLoaderData(CarrierPickupPointsControllerInterface);
  const navigate = useNavigate();
  const controller = useController(CarrierPickupPointsControllerInterface);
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
        data={{ nodes: data.points.items }}
        row={{
          handlers: {
            click: ({ row }) =>
              void navigate.to(CarrierPickupPointModifyRoute, {
                params: { carrierUuid: data.carrier.uuid, uuid: row.uuid },
              }),
          },
        }}
      >
        {({ Column }) => (
          <>
            <Column width={'var(--numbers-128)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Код ПВЗ'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value} title={row.code}>
                          {row.code}
                        </span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={'var(--numbers-256)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Наименование'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value} title={row.name}>
                          {row.name}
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
                  <Head label={'Адрес'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value} title={row.address}>
                          {row.address}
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
                  <Head label={'Состояние'} />
                  <Cell
                    render={({ row }) => (
                      <Badge
                        label={row.enabled ? 'Включён' : 'Отключён'}
                        color={row.enabled ? 'green' : 'gray'}
                        size={'sm'}
                      />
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
