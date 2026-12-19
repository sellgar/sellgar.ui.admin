import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBlocker, useLoaderData, useSubmit } from '@sellgar/app/react';

import { CarrierModifyControllerInterface } from '../../classes/controller/carrier-modify/carrier-modify-controller.interface.ts';
import type { CarrierModifyInput } from '../../classes/controller/carrier-modify/input/carrier-modify.input.ts';

import { Fields } from './fields';
import { ErrorMessage } from './error-message';
import { schema } from './form.schema.ts';

import s from './default.module.css';

export const Content: React.FC = () => {
  const data = useLoaderData(CarrierModifyControllerInterface);
  const submit = useSubmit(CarrierModifyControllerInterface);
  const methods = useForm<CarrierModifyInput>({
    mode: 'onChange',
    defaultValues: {
      code: data?.code ?? '',
      name: data?.name ?? '',
      enabled: data?.enabled ?? false,
    },
    resolver: yupResolver(schema),
  });

  useBlocker(methods.formState.isDirty);

  return (
    <FormProvider {...methods}>
      <form
        id={'fulfillment-carrier-modify'}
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
