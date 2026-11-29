import * as yup from 'yup';

import type { OrderOperationDataEntity } from '../../classes/controller/order-operation/domain/order-operation-data.entity.ts';
import type { OrderOperationInput } from '../../classes/controller/order-operation/input/order-operation.input.ts';

export const createSchema = (data: OrderOperationDataEntity): yup.ObjectSchema<OrderOperationInput> =>
  yup.object({
    reason: yup.string().trim().required('Укажите причину').max(512, 'Не более 512 символов'),
    items: yup
      .array()
      .of(
        yup
          .object({
            recordUuid: yup.string().required(),
            quantity: yup
              .number()
              .typeError('Укажите количество')
              .integer('Количество должно быть целым числом')
              .min(0, 'Количество не может быть отрицательным')
              .required('Укажите количество'),
          })
          .test('available', 'Проверьте количество', (item, context) => {
            const line = data.lines.find((entry) => entry.recordUuid === item.recordUuid);

            return (
              (line && item.quantity <= line.max) ||
              context.createError({ path: `${context.path}.quantity`, message: `Не более ${line?.max ?? 0}` })
            );
          }),
      )
      .defined()
      .test(
        'changed',
        'Измените количество хотя бы одной позиции',
        (items) =>
          data.kind !== 'adjust' ||
          items.some(
            (item) => item.quantity !== data.lines.find((line) => line.recordUuid === item.recordUuid)?.quantity,
          ),
      )
      .test('selected', 'Укажите количество хотя бы для одной позиции', (items) =>
        data.kind === 'return' || data.kind === 'restock' ? items.some((item) => item.quantity > 0) : true,
      ),
  });
