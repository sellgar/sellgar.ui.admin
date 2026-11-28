import { OrderServiceInterface } from '@library/domain';
import type { ManageOrderInput } from '@library/domain';
import { Controller, Inject, NavigateServiceInterface, UserRequestServiceInterface } from '@sellgar/app';
import { OrderReviewRoute } from '@library/route-tokens';
import { orderOperationFormat } from '@utils/format';
import { uuid } from '@utils/generate';

import type { OrderOperationDataEntity } from './domain/order-operation-data.entity.ts';
import { OrderOperationControllerInterface } from './order-operation-controller.interface.ts';

const KINDS = ['reduce', 'cancel', 'fulfill', 'return', 'restock', 'refund'];
const EFFECTS: Readonly<Record<string, string>> = {
  reduce: 'Исключённые единицы снимутся с резерва. Если заказ оплачен, начнётся возврат разницы.',
  cancel: 'Неисполненные позиции будут отменены, резерв освобождён. Если заказ оплачен, начнётся возврат денег.',
  fulfill:
    'Укажите принятое покупателем количество по каждой позиции. Остальное будет отменено, а оплаченная разница возвращена.',
  return: 'Возврат уменьшит сумму заказа и запустит возврат денег. Приёмка товара на склад оформляется отдельно.',
  restock: 'Указанное количество вернётся в остаток склада. Денежные расчёты не изменятся.',
  refund: 'Повторно отправится только невозвращённая сумма. Уже выполненные и обрабатываемые возвраты не повторяются.',
};

@Controller()
export class OrderOperationController implements OrderOperationControllerInterface {
  private data: OrderOperationDataEntity | undefined;
  private command: ManageOrderInput | undefined;

  constructor(
    @Inject(OrderServiceInterface) private readonly orders: OrderServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(UserRequestServiceInterface) private readonly requests: UserRequestServiceInterface,
  ) {}

  async loader(args: Parameters<OrderOperationControllerInterface['loader']>[0]): Promise<OrderOperationDataEntity> {
    const kind = args.params.kind;
    if (!KINDS.includes(kind)) throw new Error('Неизвестное действие с заказом');
    const order = await this.orders.findByUuid(args.params.uuid);
    this.data = {
      order,
      kind,
      lines: order.management.items
        .map((item) => {
          const snapshot = order.snapshot.items.find((line) => line.recordUuid === item.recordUuid);
          if (!snapshot) throw new Error('Состав заказа не согласован');
          const max =
            kind === 'return'
              ? item.fulfilledQuantity - item.returnedQuantity
              : kind === 'restock'
                ? item.returnedQuantity - item.restockedQuantity
                : item.quantity;
          return {
            recordUuid: item.recordUuid,
            name: snapshot.productName,
            details: [snapshot.variantName, ...snapshot.clarifications].filter(Boolean).join(' · '),
            max,
            quantity: kind === 'return' || kind === 'restock' ? 0 : max,
          };
        })
        .filter((line) => line.max > 0),
    };
    return this.data;
  }

  async action(args: Parameters<OrderOperationControllerInterface['action']>[0]): Promise<void> {
    const data = this.data;
    if (!data || data.order.uuid !== args.params.uuid || data.kind !== args.params.kind)
      throw new Error('Откройте действие заново');
    const reason = args.payload.reason.trim();
    if (!reason || reason.length > 512) throw new Error('Укажите причину длиной до 512 символов');
    const withItems = ['reduce', 'fulfill', 'return', 'restock'].includes(data.kind);
    const selectedItems = withItems ? args.payload.items : undefined;
    if (selectedItems) {
      if (
        selectedItems.length !== data.lines.length ||
        new Set(selectedItems.map((item) => item.recordUuid)).size !== selectedItems.length
      )
        throw new Error('Проверьте состав операции');
      for (const item of selectedItems) {
        const line = data.lines.find((entry) => entry.recordUuid === item.recordUuid);
        if (!line || !Number.isInteger(item.quantity) || item.quantity < 0 || item.quantity > line.max)
          throw new Error('Проверьте количество товаров');
      }
    }
    const items =
      data.kind === 'return' || data.kind === 'restock'
        ? selectedItems?.filter((item) => item.quantity > 0)
        : selectedItems;
    if (withItems && !items?.length) throw new Error('Укажите количество хотя бы для одной позиции');
    const intent = { kind: data.kind, expectedVersion: data.order.version, reason, ...(items ? { items } : {}) };
    if (
      this.command &&
      JSON.stringify({ ...intent, commandId: this.command.commandId }) !== JSON.stringify(this.command)
    )
      throw new Error(
        'Действие уже отправлялось. Повторите его с прежними значениями или закройте форму и обновите заказ.',
      );
    const confirmed = await this.requests.confirm({
      title: `${orderOperationFormat(data.kind)}?`,
      description: EFFECTS[data.kind],
      status: data.kind === 'cancel' || data.kind === 'return' ? 'destructive' : undefined,
      applyText: 'Подтвердить',
      cancelText: 'Назад',
    });
    if (!confirmed) return;
    this.command ??= { ...intent, commandId: uuid() };
    await this.orders.manage(data.order.uuid, this.command);
    await this.navigate.to(OrderReviewRoute, { params: { uuid: data.order.uuid }, replace: true, revalidate: true });
  }

  close(): Promise<void> {
    return this.navigate.close();
  }
}
