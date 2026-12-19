import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBlocker, useLoaderData, useSubmit } from '@sellgar/app/react';

import { ShopPickupPointModifyControllerInterface } from '../../classes/controller/shop-pickup-point-modify/shop-pickup-point-modify-controller.interface.ts';
import type { ShopPickupPointModifyInput } from '../../classes/controller/shop-pickup-point-modify/input/shop-pickup-point-modify.input.ts';

import { Fields } from './fields';
import { ErrorMessage } from './error-message';
import { schema } from './form.schema.ts';

import s from './default.module.css';

export const Content: React.FC = () => {
  const data = useLoaderData(ShopPickupPointModifyControllerInterface);
  const submit = useSubmit(ShopPickupPointModifyControllerInterface);
  const methods = useForm<ShopPickupPointModifyInput>({
    mode: 'onChange',
    defaultValues: {
      addressUuid: data?.addressUuid ?? '',
      name: data?.name ?? '',
      instructions: data?.instructions ?? '',
      enabled: data?.enabled ?? false,
    },
    resolver: yupResolver(schema),
  });

  useBlocker(methods.formState.isDirty);

  return (
    <FormProvider {...methods}>
      <form
        id={'fulfillment-shop-pickup-point-modify'}
        className={s.wrapper}
        noValidate={true}
        onSubmit={methods.handleSubmit((values) => submit(values))}
      >
        <Fields />
        {submit.error ? <ErrorMessage /> : null}
      </form>
    </FormProvider>
  );
};
