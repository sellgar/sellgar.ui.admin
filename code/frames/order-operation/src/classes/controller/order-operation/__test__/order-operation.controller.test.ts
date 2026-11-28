import { describe, expect, it, vi } from 'vitest';

import type { OrderServiceInterface } from '@library/domain';
import type { NavigateServiceInterface, UserRequestServiceInterface } from '@sellgar/app';

import { OrderReviewRoute } from '@library/route-tokens';

import { OrderOperationController } from '../order-operation.controller.ts';

const recordUuid = '6e12f78a-ab0d-4bbe-bc6e-af67c15da75d';
const setup = (kind: 'reduce' | 'return' | 'fulfill' | 'restock' = 'reduce') => {
  const order = {
    uuid: 'order',
    version: '9007199254740993',
    snapshot: { items: [{ recordUuid, productName: 'Тарелка', variantName: 'Белая', clarifications: [] }] },
    management: {
      items: [{ recordUuid, quantity: 2, fulfilledQuantity: 2, returnedQuantity: 1, restockedQuantity: 0 }],
    },
  };
  const findByUuid = vi.fn().mockResolvedValue(order);
  const manage = vi.fn().mockResolvedValue(order);
  const to = vi.fn().mockResolvedValue(undefined);
  const close = vi.fn().mockResolvedValue(undefined);
  const confirm = vi.fn().mockResolvedValue(true);
  const controller = new OrderOperationController(
    { findByUuid, manage } as unknown as OrderServiceInterface,
    { close, to } as unknown as NavigateServiceInterface,
    { confirm } as unknown as UserRequestServiceInterface,
  );
  const params = { uuid: 'order', kind };
  const load = () => controller.loader({ params } as Parameters<OrderOperationController['loader']>[0]);
  const action = (quantity = 1, reason = 'По просьбе покупателя') =>
    controller.action({ params, payload: { reason, items: [{ recordUuid, quantity }] } } as Parameters<
      OrderOperationController['action']
    >[0]);
  return { order, controller, load, action, findByUuid, manage, close, to, confirm };
};

describe('Manager Order operation', () => {
  it('requires confirmation and refreshes the parent order after an accepted command', async () => {
    const f = setup();
    await f.load();
    f.confirm.mockResolvedValueOnce(false);
    await f.action();
    expect(f.manage).not.toHaveBeenCalled();
    await f.action();
    expect(f.manage).toHaveBeenCalledWith(
      'order',
      expect.objectContaining({
        kind: 'reduce',
        expectedVersion: '9007199254740993',
        reason: 'По просьбе покупателя',
        items: [{ recordUuid, quantity: 1 }],
      }),
    );
    expect(f.to).toHaveBeenCalledWith(OrderReviewRoute, { params: { uuid: 'order' }, replace: true, revalidate: true });
    expect(f.close).not.toHaveBeenCalled();
  });
  it('reuses the same command and exact intent after a lost response', async () => {
    const f = setup();
    await f.load();
    f.manage.mockRejectedValueOnce(new Error('timeout'));
    await expect(f.action()).rejects.toThrow('timeout');
    await f.action();
    expect(f.manage.mock.calls[1][1]).toEqual(f.manage.mock.calls[0][1]);
    expect(f.manage.mock.calls[0][1]).not.toHaveProperty('amount');
  });
  it('does not silently change a previously sent operation on retry', async () => {
    const f = setup();
    await f.load();
    f.manage.mockRejectedValue(new Error('timeout'));
    await expect(f.action()).rejects.toThrow('timeout');
    await expect(f.action(0)).rejects.toThrow('Действие уже отправлялось');
    expect(f.manage).toHaveBeenCalledOnce();
  });
  it('limits returned units to delivered minus already returned', async () => {
    const f = setup('return');
    const data = await f.load();
    expect(data.lines[0].max).toBe(1);
    await expect(f.action(2)).rejects.toThrow('Проверьте количество');
    await expect(f.action(0)).rejects.toThrow('Укажите количество');
    expect(f.manage).not.toHaveBeenCalled();
    await f.action(1);
    expect(f.manage.mock.calls[0][1].items).toEqual([{ recordUuid, quantity: 1 }]);
  });
  it('excludes already-cancelled lines from final fulfillment', async () => {
    const f = setup('fulfill');
    f.order.management.items[0].quantity = 0;
    expect((await f.load()).lines).toEqual([]);
  });
  it('requires a meaningful reason', async () => {
    const f = setup();
    await f.load();
    await expect(f.action(1, '  ')).rejects.toThrow('Укажите причину');
    expect(f.confirm).not.toHaveBeenCalled();
    expect(f.manage).not.toHaveBeenCalled();
  });
});
