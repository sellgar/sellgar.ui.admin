import React from 'react';
import { useController as useFormController } from 'react-hook-form';

import { useController, useLoaderData, useSubmit } from '@sellgar/app/react';
import { Caption, NewSelectList, Typography } from '@sellgar/kit';

import type { ShopReceivingInput } from '../../../classes/controller/shop-receiving/input/shop-receiving.input.ts';
import { ShopReceivingControllerInterface } from '../../../classes/controller/shop-receiving/shop-receiving-controller.interface.ts';
import s from './default.module.css';

export const Points: React.FC = () => {
  const data = useLoaderData(ShopReceivingControllerInterface);
  const controller = useController(ShopReceivingControllerInterface);
  const submit = useSubmit(ShopReceivingControllerInterface);
  const { field, fieldState } = useFormController<ShopReceivingInput, 'pickupPointUuids'>({ name: 'pickupPointUuids' });

  return (
    <section className={s.wrapper} aria-labelledby={'shop-receiving-points-label'}>
      <Typography size={'body-m'} weight={'medium'}>
        <h3 id={'shop-receiving-points-label'}>
          Пункты самовывоза · выбрано {field.value.length} из {data.pickupPoints.length}
        </h3>
      </Typography>
      <div className={s.list}>
        <NewSelectList.Multiple
          aria-labelledby={'shop-receiving-points-label'}
          options={data.pickupPoints}
          resolveKey={(item) => item.point.uuid}
          resolveValue={(item) => item.point.name}
          resolveCaption={(item) => `${item.point.address}${item.point.enabled ? '' : ' · Отключён в справочнике'}`}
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
