import React from 'react';
import { useLoaderData, useNavigate, useController, useRevalidate } from '@sellgar/app/react';
import { Badge, Typography } from '@sellgar/kit';
import { Table as KitTable } from '@sellgar/kit/table';
import { PickupPointModifyRoute } from '@library/route-tokens';

import { PickupPointsControllerInterface } from '../../classes/controller/pickup-points/pickup-points-controller.interface.ts';
import { LoadError } from './load-error';

import s from './default.module.css';

export const Table: React.FC = () => {
  const data = useLoaderData(PickupPointsControllerInterface);
  const navigate = useNavigate();
  const controller = useController(PickupPointsControllerInterface);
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
        data={{ nodes: data.items }}
        row={{
          handlers: { click: ({ row }) => void navigate.to(PickupPointModifyRoute, { params: { uuid: row.uuid } }) },
        }}
      >
        {({ Column }) => (
          <>
            <Column width={'var(--numbers-320)'}>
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
            <Column>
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
