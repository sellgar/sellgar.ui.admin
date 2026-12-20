import { describe, expect, it, vi } from 'vitest';
import type { FulfillmentServiceInterface } from '@library/domain';
import { DeliveryMethodsRoute } from '@library/route-tokens';
import { ConflictException, type NavigateServiceInterface, type NavigationBlockerServiceInterface } from '@sellgar/app';
import { DeliveryMethodModifyController } from '../delivery-method-modify.controller.ts';

const setup = () => {
  const record = { code: 'pickup', name: 'Pickup', enabled: false, version: '9007199254740993' };
  const read = vi.fn().mockResolvedValue(record);
  const update = vi.fn().mockResolvedValue(record);
  const create = vi.fn().mockResolvedValue(record);
  const to = vi.fn().mockResolvedValue(undefined);
  const allow = vi.fn((action: () => Promise<void>) => action());
  const controller = new DeliveryMethodModifyController(
    { method: read, updateMethod: update, createMethod: create } as unknown as FulfillmentServiceInterface,
    { to } as unknown as NavigateServiceInterface,
    { allow } as unknown as NavigationBlockerServiceInterface,
  );
  const params = { code: 'pickup' };
  const payload = { name: ' Pickup ', enabled: true };
  const load = () => controller.loader({ params } as Parameters<DeliveryMethodModifyController['loader']>[0]);
  const action = (value = payload) =>
    controller.action({ params, payload: value } as Parameters<DeliveryMethodModifyController['action']>[0]);
  return { record, controller, update, create, to, allow, params, payload, load, action };
};

describe('DeliveryMethodModifyController command delivery', () => {
  it('sends the loaded decimal version and normalized fields, then refreshes the list', async () => {
    const f = setup();
    await f.load();
    await f.action();
    expect(f.update).toHaveBeenCalledWith('pickup', {
      ...{ name: 'Pickup', enabled: true },
      commandId: expect.any(String),
      expectedVersion: '9007199254740993',
    });
    expect(f.allow).toHaveBeenCalledOnce();
    expect(f.to).toHaveBeenCalledWith(DeliveryMethodsRoute, { replace: true, revalidate: true });
  });

  it('reuses command identity after a lost response and blocks a different intent', async () => {
    const f = setup();
    await f.load();
    f.update.mockRejectedValueOnce(new Error('Connection lost'));
    await expect(f.action()).rejects.toThrow('Connection lost');
    expect(f.to).not.toHaveBeenCalled();
    await expect(f.action({ ...f.payload, name: 'Changed' })).rejects.toThrow(
      'Результат предыдущей отправки неизвестен',
    );
    expect(f.update).toHaveBeenCalledTimes(1);
    await f.action();
    expect(f.update.mock.calls[1]).toEqual(f.update.mock.calls[0]);
  });

  it('keeps the form open on a version conflict and allows correction after a known rejection', async () => {
    const f = setup();
    await f.load();
    f.update.mockRejectedValueOnce(new ConflictException());
    await expect(f.action()).rejects.toBeInstanceOf(ConflictException);
    expect(f.to).not.toHaveBeenCalled();
    await f.action({ ...f.payload, name: 'Changed' });
    const first = f.update.mock.calls[0].at(-1);
    const second = f.update.mock.calls[1].at(-1);
    expect(second.commandId).not.toBe(first.commandId);
  });

  it('rejects a submission for a different route before sending a command', async () => {
    const f = setup();
    await f.load();
    await expect(
      f.controller.action({ params: { ...f.params, code: 'other' }, payload: f.payload } as Parameters<
        DeliveryMethodModifyController['action']
      >[0]),
    ).rejects.toThrow('заново');
    expect(f.update).not.toHaveBeenCalled();
  });
});
