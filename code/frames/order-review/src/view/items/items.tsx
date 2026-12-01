import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { Table } from '@sellgar/kit/table';
import { amountFormat } from '@utils/format';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import s from './default.module.css';

const QUANTITIES = [
  ['cancelledQuantity', 'Отменено', 120],
  ['fulfilledQuantity', 'Выдано покупателю', 180],
  ['returnedQuantity', 'Возврат оформлен', 160],
  ['restockedQuantity', 'Принято обратно', 160],
] as const;

export const Items: React.FC = () => {
  const order = useLoaderData(OrderReviewControllerInterface);
  const rows = React.useMemo(
    () =>
      order.snapshot.items.map((item) => ({
        ...item,
        current: order.management.items.find((line) => line.recordUuid === item.recordUuid),
      })),
    [order],
  );

  return (
    <section className={s.wrapper} aria-labelledby={'order-items-title'}>
      <Typography size={'body-m'} weight={'medium'}>
        <h2 id={'order-items-title'}>Состав заказа</h2>
      </Typography>
      <Table data={{ nodes: rows }} size={'lg'}>
        {({ Column }) => (
          <>
            <Column minWidth={280}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Товар'} />
                  <Cell
                    render={({ row }) => (
                      <div className={s.product}>
                        <Typography size={'caption-l'} weight={'medium'}>
                          <p>{row.productName}</p>
                        </Typography>
                        <Typography size={'caption-m'}>
                          <p className={s.secondary}>
                            {[row.variantName, ...row.clarifications].filter(Boolean).join(' · ')}
                          </p>
                        </Typography>
                        {row.article ? (
                          <Typography size={'caption-m'}>
                            <p className={s.secondary}>Артикул: {row.article}</p>
                          </Typography>
                        ) : null}
                      </div>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={120}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'В заказе'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'caption-l'}>
                        <span>{row.current?.quantity ?? '—'}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            {QUANTITIES.map(([field, label, width]) => (
              <Column width={width} key={field}>
                {({ Head, Cell }) => (
                  <>
                    <Head label={label} />
                    <Cell
                      render={({ row }) => (
                        <Typography size={'caption-l'}>
                          <span>{row.current?.[field] ?? '—'}</span>
                        </Typography>
                      )}
                    />
                  </>
                )}
              </Column>
            ))}
            <Column width={160}>
              {({ Head, Cell }) => (
                <>
                  <Head label={'Цена за единицу'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'caption-l'}>
                        <span>
                          {amountFormat(row.unitPrice.value, { hundredthsAfterDecimal: true })}{' '}
                          {row.unitPrice.currencyCode}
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
                  <Head label={'Итого'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'caption-l'}>
                        <span>
                          {row.current ? amountFormat(row.current.subtotal, { hundredthsAfterDecimal: true }) : '—'}{' '}
                          {order.snapshot.currencyCode}
                        </span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
          </>
        )}
      </Table>
      <Typography size={'caption-m'}>
        <p className={s.secondary}>
          «В заказе» — количество после исключений, до вычета оформленных возвратов. «Итого» учитывает исключения и
          оформленные возвраты. «Принято обратно» — товары, фактически полученные на склад.
        </p>
      </Typography>
    </section>
  );
};
