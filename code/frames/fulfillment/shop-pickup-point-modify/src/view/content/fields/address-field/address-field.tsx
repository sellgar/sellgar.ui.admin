import React from 'react';
import { useController, useFormContext } from 'react-hook-form';
import { useController as useAppController, useLoaderData, useRevalidate, useSubmit } from '@sellgar/app/react';
import { Button, Caption, Field, Label, SelectList, Scrollbar } from '@sellgar/kit';
import { ShopPickupPointModifyControllerInterface } from '../../../../classes/controller/shop-pickup-point-modify/shop-pickup-point-modify-controller.interface.ts';
import { PickupAddressesControllerInterface } from '../../../../classes/controller/pickup-addresses/pickup-addresses-controller.interface.ts';
import type { ShopPickupPointModifyInput } from '../../../../classes/controller/shop-pickup-point-modify/input/shop-pickup-point-modify.input.ts';
import s from './default.module.css';

export const AddressField: React.FC = () => {
  const { control } = useFormContext<ShopPickupPointModifyInput>();
  const {
    field,
    fieldState: { error },
  } = useController({ control, name: 'addressUuid' });
  const point = useLoaderData(ShopPickupPointModifyControllerInterface);
  const page = useLoaderData(PickupAddressesControllerInterface);
  const controller = useAppController(PickupAddressesControllerInterface);
  const revalidate = useRevalidate(PickupAddressesControllerInterface);
  const submit = useSubmit(ShopPickupPointModifyControllerInterface);
  const addresses = [
    ...new Map([...(point ? [point.address] : []), ...page.items].map((address) => [address.uuid, address])).values(),
  ];
  const options = addresses.map((address) => ({
    uuid: address.uuid,
    label:
      address.address +
      (!address.present ? ' · исключён из магазина' : address.type !== 'pickup' ? ' · тип адреса изменён' : ''),
    disabled: !address.present || address.type !== 'pickup',
  }));
  return (
    <div className={s.wrapper}>
      <Field>
        <Field.Label>
          <Label label={'Адрес магазина'} />
        </Field.Label>
        <Field.Content>
          <div className={s.choices}>
            <Scrollbar>
              <SelectList
                options={options}
                optionKey={'uuid'}
                optionValue={'label'}
                value={field.value}
                onChange={(value) => field.onChange(value ?? '')}
                disabled={submit.inProcess}
              />
            </Scrollbar>
          </div>
        </Field.Content>
        <Field.Caption>
          <Caption caption={'Адреса изменяются в карточке магазина. После изменения откройте форму заново.'} />
        </Field.Caption>
        {error ? (
          <Field.Caption>
            <Caption state={'destructive'} caption={error.message ?? 'Выберите адрес'} />
          </Field.Caption>
        ) : null}
      </Field>
      {revalidate.error ? (
        <Caption state={'destructive'} caption={'Не удалось загрузить адреса. Повторите загрузку.'} />
      ) : null}
      {controller.hasMore || revalidate.error ? (
        <Button
          type={'button'}
          style={'secondary'}
          disabled={submit.inProcess}
          inProcess={revalidate.inProcess}
          onClick={() => void revalidate().catch(() => undefined)}
        >
          {revalidate.error ? 'Повторить загрузку' : 'Загрузить ещё адреса'}
        </Button>
      ) : null}
    </div>
  );
};
