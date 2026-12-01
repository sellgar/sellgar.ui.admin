import React from 'react';
import * as ReactHookForm from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { useLoaderData, useSubmit } from '@sellgar/app/react';
import { Button, Caption, Field, Input, Label, Select } from '@sellgar/kit';
import { SearchLineIcon } from '@sellgar/kit/icons';
import { orderStatusFormat } from '@utils/format';

import { SearchControllerInterface } from '../../classes/controller/search/search-controller.interface.ts';

import { schema } from './form.schema';
import type { SearchFormData } from './form.types';

import s from './default.module.css';

const STATUSES = [
  '',
  'draft',
  'ready',
  'processing',
  'paid',
  'cancelled',
  'completed',
  'partially_returned',
  'returned',
  'expired',
].map((status) => ({
  value: status,
  label: status ? orderStatusFormat(status) : 'Все',
}));

export const Search: React.FC = () => {
  const query = useLoaderData(SearchControllerInterface);
  const submit = useSubmit(SearchControllerInterface);
  const form = ReactHookForm.useForm<SearchFormData>({
    values: { search: query.search ?? '', status: query.status ?? '' },
    resolver: yupResolver(schema),
  });
  const error = form.formState.errors.search?.message;
  const search = form.handleSubmit((values) =>
    submit({ search: values.search || undefined, status: values.status || undefined }),
  );

  return (
    <ReactHookForm.FormProvider {...form}>
      <form className={s.wrapper} noValidate={true} onSubmit={search}>
        <div className={s.search}>
          <Input
            {...form.register('search')}
            size={'xs'}
            aria-label={'Поиск заказов'}
            placeholder={'Заказ, телефон или email'}
            leadIcon={<SearchLineIcon />}
            disabled={form.formState.isSubmitting}
            target={error ? 'destructive' : undefined}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'order-search-error' : undefined}
          />
          {error ? (
            <div id={'order-search-error'} role={'alert'}>
              <Caption state={'destructive'} caption={error} />
            </div>
          ) : null}
        </div>
        <div className={s.status}>
          <Field>
            <Field.Label>
              <Label label={'Состояние'} />
            </Field.Label>
            <Field.Content>
              <ReactHookForm.Controller
                name={'status'}
                control={form.control}
                render={({ field }) => (
                  <Select
                    options={STATUSES}
                    optionKey={'value'}
                    optionValue={'label'}
                    value={field.value}
                    onChange={(value) => field.onChange(value ?? '')}
                    size={'xs'}
                    disabled={submit.inProcess}
                  />
                )}
              />
            </Field.Content>
          </Field>
        </div>
        <Button type={'submit'} size={'sm'} style={'secondary'} inProcess={submit.inProcess}>
          Найти
        </Button>
      </form>
    </ReactHookForm.FormProvider>
  );
};
