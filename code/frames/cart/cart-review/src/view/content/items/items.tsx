import React from 'react';

import { useRevalidate } from '@sellgar/app/react';
import { Typography } from '@sellgar/kit';
import { Table } from '@sellgar/kit/table';
import type { CartItemEntity } from '@library/domain';

import { Entry } from './entry';
import { Amount } from './amount';
import { Calculation } from './calculation';

import s from './default.module.css';

interface IProps {
  items: CartItemEntity[];
  currencyCode: string;
}

export const Items: React.FC<IProps> = (props) => {
  const revalidate = useRevalidate();

  return (
    <section className={s.wrapper} aria-label="Состав корзины">
      <Table
        data={{ nodes: props.items }}
        loading={revalidate.inProcess}
        size="sm"
        style="secondary"
        surface="standalone"
        layout={{
          scroll: 'external',
          stickyHeader: false,
          virtualization: false,
        }}
      >
        {({ Column, Empty }) => (
          <>
            <Column minWidth={184}>
              {({ Head, Cell }) => (
                <>
                  <Head label="Товар" />
                  <Cell render={({ row }) => <Entry item={row} />} />
                </>
              )}
            </Column>
            <Column width={96} align="right">
              {({ Head, Cell }) => (
                <>
                  <Head label="На складе" />
                  <Cell
                    render={({ row }) => (
                      <Typography size="caption-l" weight="regular">
                        <span className={s.quantity}>{row.availableQuantity ?? 'Неизвестно'}</span>
                      </Typography>
                    )}
                  />
                </>
              )}
            </Column>
            <Column width={164} align="right">
              {({ Head, Cell }) => (
                <>
                  <Head label="Цена × Кол-во" />
                  <Cell render={({ row }) => <Calculation item={row} />} />
                </>
              )}
            </Column>
            <Column width={144} align="right">
              {({ Head, Cell }) => (
                <>
                  <Head label="Сумма" />
                  <Cell
                    render={({ row }) => (
                      <Amount value={row.subtotal} currencyCode={row.price?.currencyCode ?? props.currencyCode} />
                    )}
                  />
                </>
              )}
            </Column>
            <Empty>
              <Typography size="caption-l" weight="regular">
                <p role="status">В корзине пока нет товаров</p>
              </Typography>
            </Empty>
          </>
        )}
      </Table>
    </section>
  );
};
