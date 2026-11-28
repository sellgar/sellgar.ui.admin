import React from 'react';

import { useLoaderData, useSubmit } from '@sellgar/app/react';
import { Button, Field, Input, Label, Select } from '@sellgar/kit';
import { SearchLineIcon } from '@sellgar/kit/icons';
import { orderStatusFormat } from '@utils/format';

import { SearchControllerInterface } from '../../classes/controller/search/search-controller.interface.ts';

import s from './default.module.css';

const STATUSES = ['', 'draft', 'ready', 'processing', 'paid', 'cancelled', 'completed', 'expired'].map((status) => ({
  value: status,
  label: status ? orderStatusFormat(status) : 'Все',
}));

export const Search: React.FC = () => {
  const query = useLoaderData(SearchControllerInterface);
  const submit = useSubmit(SearchControllerInterface);
  const [status, setStatus] = React.useState(query.status ?? '');

  React.useEffect(() => setStatus(query.status ?? ''), [query.status]);

  const search: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const text = String(fields.get('search') ?? '').trim();
    void submit({ search: text || undefined, status: status || undefined });
  };

  return (
    <form key={JSON.stringify(query)} className={s.wrapper} onSubmit={search}>
      <div className={s.search}>
        <Input
          name={'search'}
          defaultValue={query.search ?? ''}
          maxLength={256}
          size={'xs'}
          aria-label={'Поиск заказов'}
          placeholder={'Заказ, телефон или email'}
          leadIcon={<SearchLineIcon />}
        />
      </div>
      <div className={s.status}>
        <Field>
          <Field.Label>
            <Label label={'Состояние'} />
          </Field.Label>
          <Field.Content>
            <Select
              options={STATUSES}
              optionKey={'value'}
              optionValue={'label'}
              value={status}
              onChange={(value) => setStatus(value ?? '')}
              size={'xs'}
              disabled={submit.inProcess}
            />
          </Field.Content>
        </Field>
      </div>
      <Button type={'submit'} size={'sm'} style={'secondary'} inProcess={submit.inProcess}>
        Найти
      </Button>
    </form>
  );
};
