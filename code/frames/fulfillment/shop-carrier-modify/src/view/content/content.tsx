import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBlocker, useLoaderData, useSubmit } from '@sellgar/app/react';

import { ShopCarrierModifyControllerInterface } from '../../classes/controller/shop-carrier-modify/shop-carrier-modify-controller.interface.ts';
import type { ShopCarrierModifyInput } from '../../classes/controller/shop-carrier-modify/input/shop-carrier-modify.input.ts';

import { Fields } from './fields';
import { ErrorMessage } from './error-message';
import { schema } from './form.schema.ts';

import s from './default.module.css';

export const Content: React.FC = () => {
  const data = useLoaderData(ShopCarrierModifyControllerInterface);
  const submit = useSubmit(ShopCarrierModifyControllerInterface);
  const methods = useForm<ShopCarrierModifyInput>({
    mode: 'onChange',
    defaultValues: {
      enabled: data.setting?.enabled ?? false,
    },
    resolver: yupResolver(schema),
  });

  useBlocker(methods.formState.isDirty);

  return (
    <FormProvider {...methods}>
      <form
        id={'fulfillment-shop-carrier-modify'}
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
