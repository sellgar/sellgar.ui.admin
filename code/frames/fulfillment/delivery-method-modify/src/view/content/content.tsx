import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBlocker, useLoaderData, useSubmit } from '@sellgar/app/react';

import { DeliveryMethodModifyControllerInterface } from '../../classes/controller/delivery-method-modify/delivery-method-modify-controller.interface.ts';
import type { DeliveryMethodModifyInput } from '../../classes/controller/delivery-method-modify/input/delivery-method-modify.input.ts';

import { Fields } from './fields';
import { ErrorMessage } from './error-message';
import { schema } from './form.schema.ts';

import s from './default.module.css';

export const Content: React.FC = () => {
  const data = useLoaderData(DeliveryMethodModifyControllerInterface);
  const submit = useSubmit(DeliveryMethodModifyControllerInterface);
  const methods = useForm<DeliveryMethodModifyInput>({
    mode: 'onChange',
    defaultValues: {
      name: data?.name ?? '',
      enabled: data?.enabled ?? false,
    },
    resolver: yupResolver(schema),
  });

  useBlocker(methods.formState.isDirty);

  return (
    <FormProvider {...methods}>
      <form
        id={'fulfillment-delivery-method-modify'}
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
