import React from 'react';
import { useController as useFormController } from 'react-hook-form';
import { useController, useLoaderData, useSubmit } from '@sellgar/app/react';
import { Caption, NewSelectList, Typography } from '@sellgar/kit';

import { ShopReceivingControllerInterface } from '../../../classes/controller/shop-receiving/shop-receiving-controller.interface.ts';
import type { ShopReceivingInput } from '../../../classes/controller/shop-receiving/input/shop-receiving.input.ts';

import s from './default.module.css';

export const Methods: React.FC = () => {
  const data = useLoaderData(ShopReceivingControllerInterface);
  const controller = useController(ShopReceivingControllerInterface);
  const submit = useSubmit(ShopReceivingControllerInterface);
  const { field, fieldState } = useFormController<ShopReceivingInput, 'methodCodes'>({ name: 'methodCodes' });

  return (
    <section className={s.wrapper} aria-labelledby={'shop-receiving-methods-label'}>
      <Typography size={'body-m'} weight={'medium'}>
        <h3 id={'shop-receiving-methods-label'}>
          Способы получения · выбрано {field.value.length} из {data.methods.length}
        </h3>
      </Typography>
      <div className={s.list}>
        <NewSelectList.Multiple
          aria-labelledby={'shop-receiving-methods-label'}
          options={data.methods}
          resolveKey={(item) => item.method.code}
          resolveValue={(item) => item.method.name}
          resolveCaption={(item) => (item.method.enabled ? undefined : 'Отключён в справочнике')}
          value={field.value}
          onChange={field.onChange}
          onBlur={field.onBlur}
          disabled={submit.inProcess || controller.awaitingConfirmation || controller.requiresReopen}
          emptyText={'Справочник пуст'}
        />
      </div>
      {fieldState.error ? <Caption state={'destructive'} caption={fieldState.error.message} /> : null}
    </section>
  );
};
