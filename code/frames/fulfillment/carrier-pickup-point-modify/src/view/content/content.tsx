import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBlocker, useLoaderData, useSubmit } from '@sellgar/app/react';

import { CarrierPickupPointModifyControllerInterface } from '../../classes/controller/carrier-pickup-point-modify/carrier-pickup-point-modify-controller.interface.ts';
import type { CarrierPickupPointModifyInput } from '../../classes/controller/carrier-pickup-point-modify/input/carrier-pickup-point-modify.input.ts';

import { Fields } from './fields';
import { ErrorMessage } from './error-message';
import { schema } from './form.schema.ts';

import s from './default.module.css';

export const Content: React.FC = () => {
  const data = useLoaderData(CarrierPickupPointModifyControllerInterface);
  const submit = useSubmit(CarrierPickupPointModifyControllerInterface);
  const methods = useForm<CarrierPickupPointModifyInput>({
    mode: 'onChange',
    defaultValues: {
      code: data?.code ?? '',
      name: data?.name ?? '',
      address: data?.address ?? '',
      instructions: data?.instructions ?? '',
      enabled: data?.enabled ?? false,
    },
    resolver: yupResolver(schema),
  });

  useBlocker(methods.formState.isDirty);

  return (
    <FormProvider {...methods}>
      <form
        id={'fulfillment-carrier-pickup-point-modify'}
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
