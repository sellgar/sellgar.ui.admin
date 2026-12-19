import React from 'react';
import { useLoaderData, useNavigate } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { Table as KitTable } from '@sellgar/kit/table';
import { ShopOptionModifyRoute } from '@library/route-tokens';
import { ShopReceivingOptionsControllerInterface } from '../../classes/controller/shop-receiving-options/shop-receiving-options-controller.interface.ts';
import s from './default.module.css';

export const Table: React.FC = () => {
  const data = useLoaderData(ShopReceivingOptionsControllerInterface);
  const navigate = useNavigate();
  return (
    <div className={s.wrapper}>
      <KitTable
        size={'lg'}
        data={{ nodes: data.options }}
        row={{
          handlers: {
            click: ({ row }) =>
              void navigate.to(ShopOptionModifyRoute, { params: { shopUuid: data.shop.uuid, code: row.method.code } }),
          },
        }}
      >
        {({ Column }) => (
          <>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Способ'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.method.name}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={'var(--numbers-160)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Название в магазине'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.option?.name ?? 'Не настроено'}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={'var(--numbers-160)'}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Порядок'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'body-s'}>
                        <span className={s.value}>{row.option?.sortOrder ?? '—'}</span>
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
                        <span className={s.value}>{row.method.enabled ? 'Включён' : 'Отключён'}</span>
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
                        <span className={s.value}>{row.option?.enabled ? 'Включён' : 'Отключён'}</span>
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
