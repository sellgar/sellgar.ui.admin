import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBlocker, useLoaderData, useSubmit } from '@sellgar/app/react';

import { ShopReceivingControllerInterface } from '../../classes/controller/shop-receiving/shop-receiving-controller.interface.ts';
import type { ShopReceivingInput } from '../../classes/controller/shop-receiving/input/shop-receiving.input.ts';

import { Methods } from './methods';
import { Points } from './points';
import { ErrorMessage } from './error-message';
import { schema } from './form.schema.ts';

import s from './default.module.css';

export const Content: React.FC = () => {
  const data = useLoaderData(ShopReceivingControllerInterface);
  const submit = useSubmit(ShopReceivingControllerInterface);
  const methods = useForm<ShopReceivingInput>({
    mode: 'onChange',
    defaultValues: {
      methodCodes: data.methods.filter((item) => item.setting?.enabled).map((item) => item.method.code),
      pickupPointUuids: data.pickupPoints.filter((item) => item.setting?.enabled).map((item) => item.point.uuid),
    },
    resolver: yupResolver(schema),
  });

  useBlocker(methods.formState.isDirty);

  return (
    <FormProvider {...methods}>
      <form
        id={'shop-receiving'}
        className={s.wrapper}
        noValidate={true}
        onSubmit={methods.handleSubmit((values) => submit(values))}
      >
        <Methods />
        <Points />
        {submit.error ? <ErrorMessage /> : null}
      </form>
    </FormProvider>
  );
};
