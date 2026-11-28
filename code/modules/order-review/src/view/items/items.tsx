import React from 'react';

import { useLoaderData } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { Table } from '@sellgar/kit/table';
import { amountFormat } from '@utils/format';

import { OrderReviewControllerInterface } from '../../classes/controller/order-review/order-review-controller.interface.ts';

import s from './default.module.css';

const QUANTITIES = [
  ['quantity', 'Не отменено'],
  ['fulfilledQuantity', 'Выдано'],
  ['returnedQuantity', 'Возвращено'],
  ['restockedQuantity', 'Принято на склад'],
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
                  <Head label={'Заказано'} />
                  <Cell
                    render={({ row }) => (
                      <Typography size={'caption-l'}>
                        <span>{row.quantity}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            {QUANTITIES.map(([field, label]) => (
              <Column width={150} key={field}>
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
                  <Head label={'Цена'} />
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
                  <Head label={'Сумма'} />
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
          Исходные цены и заказанное количество сохранены. Корректировки и возвраты отражаются отдельно.
        </p>
      </Typography>
    </section>
  );
};
