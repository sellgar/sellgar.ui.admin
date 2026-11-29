import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useLoaderData, useSubmit } from '@sellgar/app/react';

import React from 'react';

import { StoreInventoryContextControllerInterface } from '../../../../../classes/controller/context/store-inventory-context-controller.interface.ts';
import { ReceiptInventoryControllerInterface } from '../../../../../classes/controller/operation/receipt/receipt-inventory-controller.interface.ts';
import { STORE_INVENTORY_FORM_ID } from '../../../../../constants/store-inventory.constants.ts';
import { InventoryOperationFields } from '../shared';
import { schema, type ReceiptInventoryFormData } from './form.schema.ts';

import s from './default.module.css';

export const ReceiptInventoryForm: React.FC = () => {
  const data = useLoaderData(StoreInventoryContextControllerInterface);
  const submit = useSubmit(ReceiptInventoryControllerInterface);
  const methods = useForm<ReceiptInventoryFormData>({
    mode: 'onChange',
    defaultValues: {
      quantity: 1,
      reason: '',
    },
    resolver: yupResolver(schema),
  });

  const handleSubmit = methods.handleSubmit(async (values) => {
    await submit({
      ...values,
      expectedVersion: data.record.inventory.version,
    });
  });

  return (
    <FormProvider {...methods}>
      <form noValidate={true} id={STORE_INVENTORY_FORM_ID} className={s.wrapper} onSubmit={handleSubmit}>
        <InventoryOperationFields inProcess={submit.inProcess} quantityLabel={'Количество поступления'} />
      </form>
    </FormProvider>
  );
};
