import { yupResolver } from '@hookform/resolvers/yup';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { useBlocker, useLoaderData, useSubmit } from '@sellgar/app/react';

import type { PickupPointModifyInput } from '../../classes/controller/pickup-point-modify/input/pickup-point-modify.input.ts';
import { PickupPointModifyControllerInterface } from '../../classes/controller/pickup-point-modify/pickup-point-modify-controller.interface.ts';
import s from './default.module.css';
import { ErrorMessage } from './error-message';
import { Fields } from './fields';
import { schema } from './form.schema.ts';

export const Content: React.FC = () => {
  const data = useLoaderData(PickupPointModifyControllerInterface);
  const submit = useSubmit(PickupPointModifyControllerInterface);
  const methods = useForm<PickupPointModifyInput>({
    mode: 'onChange',
    defaultValues: {
      name: data?.name ?? '',
      address: data?.address ?? '',
      instructions: data?.instructions ?? '',
    },
    resolver: yupResolver(schema),
  });

  useBlocker(methods.formState.isDirty);

  return (
    <FormProvider {...methods}>
      <form
        id={'fulfillment-pickup-point-modify'}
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
