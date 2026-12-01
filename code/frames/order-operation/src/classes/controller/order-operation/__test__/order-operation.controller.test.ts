import { describe, expect, it, vi } from 'vitest';

import type { ManageOrderInput, OrderServiceInterface } from '@library/domain';
import { ConflictException } from '@sellgar/app';
import type { NavigateServiceInterface, RevalidateServiceInterface, UserRequestServiceInterface } from '@sellgar/app';

import { OrderReviewRoute } from '@library/route-tokens';

import { OrderOperationController } from '../order-operation.controller.ts';

const recordUuid = '6e12f78a-ab0d-4bbe-bc6e-af67c15da75d';
const setup = (kind: ManageOrderInput['kind'] = 'reduce') => {
  const order = {
    uuid: 'order',
    version: '9007199254740993',
    status: kind === 'adjust' ? 'ready' : kind === 'return' || kind === 'restock' ? 'completed' : 'paid',
    snapshot: { items: [{ recordUuid, productName: 'Тарелка', variantName: 'Белая', clarifications: [] }] },
    management: {
      inProcess: false,
      refundDueAmount: '0.00',
      items: [{ recordUuid, quantity: 2, fulfilledQuantity: 2, returnedQuantity: 1, restockedQuantity: 0 }],
    },
  };
  const findByUuid = vi.fn().mockResolvedValue(order);
  const manage = vi.fn().mockResolvedValue(order);
  const to = vi.fn().mockResolvedValue(undefined);
  const close = vi.fn().mockResolvedValue(undefined);
  const confirm = vi.fn().mockResolvedValue(true);
  const revalidate = vi.fn().mockResolvedValue(undefined);
  const controller = new OrderOperationController(
    { findByUuid, manage } as unknown as OrderServiceInterface,
    { close, to } as unknown as NavigateServiceInterface,
    { confirm } as unknown as UserRequestServiceInterface,
    { revalidate } as unknown as RevalidateServiceInterface,
  );
  const params = { uuid: 'order', kind };
  const load = () => controller.loader({ params } as Parameters<OrderOperationController['loader']>[0]);
  const action = (quantity = 1, reason = 'По просьбе покупателя') =>
    controller.action({ params, payload: { reason, items: [{ recordUuid, quantity }] } } as Parameters<
      OrderOperationController['action']
    >[0]);
  return { order, controller, load, action, findByUuid, manage, close, to, confirm, revalidate };
};

describe('Manager Order operation', () => {
  it('returns from an operation to the order frame without submitting a command', async () => {
    const f = setup();
    await f.load();
    await f.controller.close();
    expect(f.to).toHaveBeenCalledWith(OrderReviewRoute, {
      params: { uuid: 'order' },
      replace: true,
      revalidate: false,
    });
    expect(f.manage).not.toHaveBeenCalled();
    expect(f.close).not.toHaveBeenCalled();
  });

  it('permits a further return after a partial return but rejects a fully returned order', async () => {
    const f = setup('return');
    f.order.status = 'partially_returned';
    expect((await f.load()).unavailableReason).toBeNull();
    await f.action(1);
    expect(f.manage).toHaveBeenCalledOnce();
    const full = setup('return');
    full.order.status = 'returned';
    full.order.management.items[0].returnedQuantity = 2;
    expect((await full.load()).unavailableReason).toContain('Действие недоступно');
    await expect(full.action(1)).rejects.toThrow('Действие недоступно');
    expect(full.manage).not.toHaveBeenCalled();
  });

  it.each(['partially_returned', 'returned'])('permits physical receipt for %s', async (status) => {
    const f = setup('restock');
    f.order.status = status;
    expect((await f.load()).unavailableReason).toBeNull();
    await f.action(1);
    expect(f.manage).toHaveBeenCalledOnce();
  });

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

describe('Order composition adjustment', () => {
  it('restores an excluded line and accepts an increase without guessing stock availability', async () => {
    const f = setup('adjust');
    f.order.management.items[0].quantity = 0;
    const data = await f.load();
    expect(data.unavailableReason).toBeNull();
    expect(data.lines).toEqual([expect.objectContaining({ recordUuid, quantity: 0, max: 2147483647 })]);
    await f.action(3);
    expect(f.manage).toHaveBeenCalledWith(
      'order',
      expect.objectContaining({
        kind: 'adjust',
        expectedVersion: f.order.version,
        items: [{ recordUuid, quantity: 3 }],
      }),
    );
  });

  it('requires every current line including zero targets in one adjustment', async () => {
    const f = setup('adjust');
    const otherRecordUuid = 'fe12f78a-ab0d-4bbe-bc6e-af67c15da75d';
    f.order.snapshot.items.push({ ...f.order.snapshot.items[0], recordUuid: otherRecordUuid });
    f.order.management.items.push({ ...f.order.management.items[0], recordUuid: otherRecordUuid, quantity: 0 });
    const data = await f.load();
    expect(data.lines).toHaveLength(2);
    await expect(f.action(3)).rejects.toThrow('Проверьте состав операции');
    expect(f.manage).not.toHaveBeenCalled();
    await f.controller.action({
      params: { uuid: 'order', kind: 'adjust' },
      payload: {
        reason: 'Согласовано',
        items: [
          { recordUuid, quantity: 3 },
          { recordUuid: otherRecordUuid, quantity: 0 },
        ],
      },
    } as Parameters<OrderOperationController['action']>[0]);
    expect(f.manage.mock.calls[0][1].items).toEqual([
      { recordUuid, quantity: 3 },
      { recordUuid: otherRecordUuid, quantity: 0 },
    ]);
  });

  it('sends zero targets and refuses a quantity above the server integer contract', async () => {
    const f = setup('adjust');
    await f.load();
    await expect(f.action(2147483648)).rejects.toThrow('Проверьте количество');
    await f.action(0);
    expect(f.manage.mock.calls[0][1].items).toEqual([{ recordUuid, quantity: 0 }]);
  });

  it('does not expose a prepayment editor for a paid order', async () => {
    const f = setup('adjust');
    f.order.status = 'paid';
    expect((await f.load()).unavailableReason).toContain('Действие недоступно');
    await expect(f.action(3)).rejects.toThrow('Действие недоступно');
    expect(f.manage).not.toHaveBeenCalled();
    expect(f.confirm).not.toHaveBeenCalled();
  });

  it('keeps refusal after payment limited to the current quantity', async () => {
    const f = setup('reduce');
    expect((await f.load()).lines[0].max).toBe(2);
    await expect(f.action(3)).rejects.toThrow('Проверьте количество');
    f.order.status = 'ready';
    expect((await f.load()).unavailableReason).toContain('Действие недоступно');
    await expect(f.action(1)).rejects.toThrow('Действие недоступно');
    expect(f.manage).not.toHaveBeenCalled();
  });

  it.each(['processing', 'management'] as const)('blocks a direct drawer during %s', async (processing) => {
    const f = setup('adjust');
    if (processing === 'processing') f.order.status = 'processing';
    else f.order.management.inProcess = true;
    expect((await f.load()).unavailableReason).toContain('обрабатывается');
    await expect(f.action()).rejects.toThrow('обрабатывается');
    expect(f.confirm).not.toHaveBeenCalled();
    expect(f.manage).not.toHaveBeenCalled();
  });

  it('refreshes the authoritative order on conflict and requires reopening instead of resubmitting intent', async () => {
    const f = setup('adjust');
    await f.load();
    f.manage.mockImplementationOnce(async () => {
      f.order.version = '9007199254740994';
      throw new ConflictException('Order version conflict');
    });
    f.revalidate.mockImplementation(async () => {
      await f.load();
    });
    await f.action(3);
    expect(f.revalidate).toHaveBeenCalledOnce();
    expect(f.findByUuid).toHaveBeenCalledTimes(2);
    expect((await f.load()).unavailableReason).toContain('Команда отклонена');
    await expect(f.action(3)).rejects.toThrow('Команда отклонена');
    expect(f.manage).toHaveBeenCalledOnce();
    expect(f.to).not.toHaveBeenCalled();
  });
});
