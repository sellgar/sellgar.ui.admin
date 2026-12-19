import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBlocker, useLoaderData, useSubmit } from '@sellgar/app/react';

import { ShopOptionModifyControllerInterface } from '../../classes/controller/shop-option-modify/shop-option-modify-controller.interface.ts';
import type { ShopOptionModifyInput } from '../../classes/controller/shop-option-modify/input/shop-option-modify.input.ts';

import { Fields } from './fields';
import { ErrorMessage } from './error-message';
import { schema } from './form.schema.ts';

import s from './default.module.css';

export const Content: React.FC = () => {
  const data = useLoaderData(ShopOptionModifyControllerInterface);
  const submit = useSubmit(ShopOptionModifyControllerInterface);
  const methods = useForm<ShopOptionModifyInput>({
    mode: 'onChange',
    defaultValues: {
      name: data.option?.name ?? data.method.name,
      enabled: data.option?.enabled ?? false,
      sortOrder: data.option?.sortOrder ?? 0,
    },
    resolver: yupResolver(schema),
  });

  useBlocker(methods.formState.isDirty);

  return (
    <FormProvider {...methods}>
      <form
        id={'fulfillment-shop-option-modify'}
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
