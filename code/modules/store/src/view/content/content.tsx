import { StoreReviewRoute } from '@library/route-tokens';
import * as App from '@sellgar/app/react';
import { Table } from '@sellgar/kit/table';

import React from 'react';

import { StoreControllerInterface } from '../../classes/controller/store/store-controller.interface.ts';
import { FilterControllerInterface } from '../../classes/controller/filter/filter-controller.interface.ts';

import { DateTime } from './date-time';
import { Product } from './product';
import { Variant } from './variant';
import { Record } from './record';
import { Inventory } from './inventory';
import { Price } from './price';
import { PriceHeading } from './price-heading';

import s from './default.module.css';

export const Content: React.FC = () => {
  const controller = App.useController(StoreControllerInterface);
  const loaderData = App.useLoaderData(StoreControllerInterface);
  const filter = App.useLoaderData(FilterControllerInterface);
  const submit = App.useSubmit(FilterControllerInterface);
  const navigate = App.useNavigate();
  const revalidate = App.useRevalidate();

  return (
    <div className={s.wrapper}>
      <Table
        key={`${filter.sortBy ?? 'createdAt'}:${filter.sortDirection ?? 'desc'}`}
        loading={revalidate.inProcess || submit.inProcess}
        lastRowTrigger={
          controller.hasMore && !revalidate.inProcess && !submit.inProcess && !revalidate.error
            ? { onLastRowVisible: () => void revalidate().catch(() => undefined) }
            : undefined
        }
        surface={'standalone'}
        size={'sm'}
        data={{ nodes: loaderData.items }}
        row={{
          handlers: {
            click: ({ row }) => void navigate.to(StoreReviewRoute, { params: { uuid: row.uuid } }),
          },
        }}
      >
        {({ Column, Subrows }) => (
          <>
            <Column
              sort={{
                directionDefault: filter.sortBy === 'name' ? (filter.sortDirection ?? 'desc') : undefined,
                onToggle: (direction) => void submit({ ...filter, sortBy: 'name', sortDirection: direction ?? 'asc' }),
              }}
            >
              {({ Head, Cell }) => (
                <>
                  <Head label={'Товар'} />
                  <Cell render={({ row }) => <Product product={row} />} />
                </>
              )}
            </Column>
            <Subrows
              accessor={(product) => product.offers}
              label={(offer) => offer.variantSnapshot?.name ?? 'Вариант не синхронизирован'}
            >
              {({ Column, Subrows }) => (
                <>
                  <Column>
                    {({ Head, Cell }) => (
                      <>
                        <Head label={'Вариант'} />
                        <Cell render={({ item }) => <Variant offer={item} />} />
                      </>
                    )}
                  </Column>
                  <Subrows accessor={(offer) => offer.records} label={(record) => record.article || 'Без артикула'}>
                    {({ Column }) => (
                      <>
                        <Column>
                          {({ Head, Cell }) => (
                            <>
                              <Head label={'Складская позиция'} />
                              <Cell render={({ item }) => <Record record={item} />} />
                            </>
                          )}
                        </Column>
                        <Column
                          align={'right'}
                          sort={{
                            directionDefault: filter.sortBy === 'price' ? (filter.sortDirection ?? 'desc') : undefined,
                            onToggle: (direction) =>
                              void submit({ ...filter, sortBy: 'price', sortDirection: direction ?? 'asc' }),
                          }}
                        >
                          {({ Head, Cell }) => (
                            <>
                              <Head label={<PriceHeading />} />
                              <Cell render={({ item }) => <Price record={item} />} />
                            </>
                          )}
                        </Column>
                        <Column align={'right'}>
                          {({ Head, Cell }) => (
                            <>
                              <Head label={'Остаток'} />
                              <Cell render={({ item }) => <Inventory record={item} value={'quantity'} />} />
                            </>
                          )}
                        </Column>
                        <Column align={'right'}>
                          {({ Head, Cell }) => (
                            <>
                              <Head label={'Резерв'} />
                              <Cell render={({ item }) => <Inventory record={item} value={'reserved'} />} />
                            </>
                          )}
                        </Column>
                        <Column align={'right'}>
                          {({ Head, Cell }) => (
                            <>
                              <Head label={'Доступно'} />
                              <Cell render={({ item }) => <Inventory record={item} value={'available'} />} />
                            </>
                          )}
                        </Column>
                        <Column
                          sort={{
                            directionDefault:
                              (filter.sortBy ?? 'createdAt') === 'createdAt'
                                ? (filter.sortDirection ?? 'desc')
                                : undefined,
                            onToggle: (direction) =>
                              void submit({ ...filter, sortBy: 'createdAt', sortDirection: direction ?? 'desc' }),
                          }}
                        >
                          {({ Head, Cell }) => (
                            <>
                              <Head label={'Создан'} />
                              <Cell render={({ item }) => <DateTime value={item.createdAt} />} />
                            </>
                          )}
                        </Column>
                        <Column
                          sort={{
                            directionDefault:
                              filter.sortBy === 'updatedAt' ? (filter.sortDirection ?? 'desc') : undefined,
                            onToggle: (direction) =>
                              void submit({ ...filter, sortBy: 'updatedAt', sortDirection: direction ?? 'desc' }),
                          }}
                        >
                          {({ Head, Cell }) => (
                            <>
                              <Head label={'Обновлён'} />
                              <Cell render={({ item }) => <DateTime value={item.updatedAt} />} />
                            </>
                          )}
                        </Column>
                      </>
                    )}
                  </Subrows>
                </>
              )}
            </Subrows>
          </>
        )}
      </Table>
    </div>
  );
};
