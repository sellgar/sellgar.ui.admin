import { OrderServiceInterface } from '@library/domain';
import type { ManageOrderInput, OrderDetailEntity } from '@library/domain';
import {
  Controller,
  Inject,
  isHttpException,
  NavigateServiceInterface,
  RevalidateServiceInterface,
  UserRequestServiceInterface,
} from '@sellgar/app';
import { OrderReviewRoute } from '@library/route-tokens';
import { orderOperationFormat } from '@utils/format';
import { uuid } from '@utils/generate';

import type { OrderOperationDataEntity } from './domain/order-operation-data.entity.ts';
import { OrderOperationControllerInterface } from './order-operation-controller.interface.ts';

const KINDS = ['adjust', 'reduce', 'cancel', 'fulfill', 'return', 'restock', 'refund'];
const EFFECTS: Readonly<Record<string, string>> = {
  adjust:
    'Количество и резерв изменятся после проверки доступности. Сумма будет рассчитана по согласованным ценам. После сохранения на оплату будет 24 часа.',
  reduce: 'Исключённые товары снимутся с резерва. Начнётся возврат оплаченной разницы.',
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
  private conflicted = false;

  constructor(
    @Inject(OrderServiceInterface) private readonly orders: OrderServiceInterface,
    @Inject(NavigateServiceInterface) private readonly navigate: NavigateServiceInterface,
    @Inject(UserRequestServiceInterface) private readonly requests: UserRequestServiceInterface,
    @Inject(RevalidateServiceInterface) private readonly revalidate: RevalidateServiceInterface,
  ) {}

  async loader(args: Parameters<OrderOperationControllerInterface['loader']>[0]): Promise<OrderOperationDataEntity> {
    const kind = args.params.kind;
    if (!KINDS.includes(kind)) throw new Error('Неизвестное действие с заказом');
    const order = await this.orders.findByUuid(args.params.uuid);
    this.data = {
      order,
      kind,
      unavailableReason: this.unavailableReason(order, kind),
      lines: order.management.items
        .map((item) => {
          const snapshot = order.snapshot.items.find((line) => line.recordUuid === item.recordUuid);
          if (!snapshot) throw new Error('Состав заказа не согласован');
          const max =
            kind === 'adjust'
              ? 2147483647
              : kind === 'return'
                ? item.fulfilledQuantity - item.returnedQuantity
                : kind === 'restock'
                  ? item.returnedQuantity - item.restockedQuantity
                  : item.quantity;
          return {
            recordUuid: item.recordUuid,
            name: snapshot.productName,
            details: [snapshot.variantName, ...snapshot.clarifications].filter(Boolean).join(' · '),
            max,
            quantity: kind === 'return' || kind === 'restock' ? 0 : item.quantity,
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
    const unavailableReason = this.unavailableReason(data.order, data.kind);
    if (unavailableReason) throw new Error(unavailableReason);

    const reason = args.payload.reason.trim();
    if (!reason || reason.length > 512) throw new Error('Укажите причину длиной до 512 символов');
    const withItems = ['adjust', 'reduce', 'fulfill', 'return', 'restock'].includes(data.kind);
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
      status: ['reduce', 'cancel', 'return'].includes(data.kind) ? 'destructive' : undefined,
      applyText: 'Подтвердить',
      cancelText: 'Назад',
    });
    if (!confirmed) return;
    this.command ??= { ...intent, commandId: uuid() };
    try {
      await this.orders.manage(data.order.uuid, this.command);
    } catch (error) {
      if (!isHttpException(error) || error.status !== 409) throw error;

      this.conflicted = true;
      await this.revalidate.revalidate();
      return;
    }
    await this.navigate.to(OrderReviewRoute, { params: { uuid: data.order.uuid }, replace: true, revalidate: true });
  }

  private unavailableReason(order: OrderDetailEntity, kind: ManageOrderInput['kind']): string | null {
    if (this.conflicted)
      return 'Команда отклонена. Актуальное состояние заказа загружено. Закройте действие и откройте его заново, чтобы проверить состав и подтвердить новое намерение.';
    if (order.management.inProcess || order.status === 'processing')
      return 'Заказ обрабатывается. Обновите состояние после завершения операции.';

    const beforeFulfillment = order.status === 'ready' || order.status === 'paid';
    const visible =
      kind === 'adjust'
        ? order.status === 'ready'
        : kind === 'reduce' || kind === 'fulfill'
          ? order.status === 'paid'
          : kind === 'cancel'
            ? beforeFulfillment
            : kind === 'return'
              ? order.status === 'completed' || order.status === 'partially_returned'
              : kind === 'restock'
                ? order.status === 'completed' || order.status === 'partially_returned' || order.status === 'returned'
                : order.management.refundDueAmount !== '0.00';

    return visible
      ? null
      : 'Действие недоступно для текущего состояния заказа. Вернитесь к заказу и выберите доступное действие.';
  }

  close(): Promise<void> {
    if (!this.data) return this.navigate.close();

    return this.navigate.to(OrderReviewRoute, {
      params: { uuid: this.data.order.uuid },
      replace: true,
      revalidate: false,
    });
  }
}
