import React from 'react';
import { useLoaderData, useNavigate, useController, useRevalidate } from '@sellgar/app/react';
import { Badge, Typography } from '@sellgar/kit';
import { Table as KitTable } from '@sellgar/kit/table';
import { DeliveryMethodModifyRoute } from '@library/route-tokens';

import { DeliveryMethodsControllerInterface } from '../../classes/controller/delivery-methods/delivery-methods-controller.interface.ts';
import { LoadError } from './load-error';

import s from './default.module.css';

export const Table: React.FC = () => {
  const data = useLoaderData(DeliveryMethodsControllerInterface);
  const navigate = useNavigate();
  const controller = useController(DeliveryMethodsControllerInterface);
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
          handlers: { click: ({ row }) => void navigate.to(DeliveryMethodModifyRoute, { params: { code: row.code } }) },
        }}
      >
        {({ Column }) => (
          <>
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
