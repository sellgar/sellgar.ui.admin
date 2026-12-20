import React from 'react';
import { useController, useLoaderData, useRevalidate, useSubmit } from '@sellgar/app/react';
import { Badge, Button, Checkbox, Typography } from '@sellgar/kit';
import { Table } from '@sellgar/kit/table';

import { ShopMethodsControllerInterface } from '../../../classes/controller/shop-methods/shop-methods-controller.interface.ts';

import s from './default.module.css';

export const Methods: React.FC = () => {
  const data = useLoaderData(ShopMethodsControllerInterface);
  const controller = useController(ShopMethodsControllerInterface);
  const submit = useSubmit(ShopMethodsControllerInterface);
  const revalidate = useRevalidate(ShopMethodsControllerInterface);
  return (
    <section className={s.wrapper}>
      <Typography size={'body-m'} weight={'medium'}>
        <h3>Способы получения</h3>
      </Typography>
      <Typography size={'body-s'}>
        <p>Выберите способы из справочника. Изменения сохраняются сразу.</p>
      </Typography>
      <Table size={'lg'} data={{ nodes: data.items }} loading={revalidate.inProcess}>
        {({ Column }) => (
          <>
            <Column>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Наименование'} />
                  <Cell
                    render={({ row }) => (
                      <div className={s.name}>
                        <Typography size={'body-s'}>{row.method.name}</Typography>
                        {!row.method.enabled ? (
                          <Badge label={'Отключён в справочнике'} color={'gray'} size={'sm'} />
                        ) : null}
                      </div>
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
                      <Checkbox
                        aria-label={`Подключить ${row.method.name} к магазину`}
                        checked={row.setting?.enabled ?? false}
                        disabled={submit.inProcess || revalidate.inProcess}
                        onChange={(event) =>
                          void submit({ identity: row.method.code, enabled: event.target.checked }).catch(
                            () => undefined,
                          )
                        }
                      />
                    )}
                  />
                </>
              )}
            </Column>
          </>
        )}
      </Table>
      {submit.error ? (
        <Typography size={'body-s'}>
          <p>Не удалось сохранить изменение. Повторите сохранение или обновите список.</p>
        </Typography>
      ) : null}
      {submit.error && controller.retryPayload ? (
        <Button
          disabled={submit.inProcess}
          onClick={() => void submit(controller.retryPayload!).catch(() => undefined)}
        >
          Повторить сохранение
        </Button>
      ) : null}
      {revalidate.error ? (
        <Typography size={'body-s'}>
          <p>Не удалось загрузить список.</p>
        </Typography>
      ) : null}
      <div className={s.actions}>
        <Button
          style={'secondary'}
          disabled={submit.inProcess || revalidate.inProcess}
          onClick={() => void controller.refresh().catch(() => undefined)}
        >
          Обновить
        </Button>
        {controller.hasMore ? (
          <Button
            style={'secondary'}
            disabled={submit.inProcess || revalidate.inProcess}
            onClick={() => void revalidate().catch(() => undefined)}
          >
            Показать ещё
          </Button>
        ) : null}
      </div>
    </section>
  );
};
