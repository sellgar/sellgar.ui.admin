import { describe, expect, it, vi } from 'vitest';
import type { FulfillmentServiceInterface } from '@library/domain';
import { CarrierPickupPointsRoute } from '@library/route-tokens';
import { ConflictException, type NavigateServiceInterface, type NavigationBlockerServiceInterface } from '@sellgar/app';
import { CarrierPickupPointModifyController } from '../carrier-pickup-point-modify.controller.ts';

const setup = () => {
  const record = {
    uuid: 'point',
    carrierUuid: 'carrier',
    code: 'point',
    name: 'Point',
    address: 'Address',
    instructions: null,
    enabled: false,
    version: '9007199254740993',
  };
  const read = vi.fn().mockResolvedValue(record);
  const update = vi.fn().mockResolvedValue(record);
  const create = vi.fn().mockResolvedValue(record);
  const to = vi.fn().mockResolvedValue(undefined);
  const allow = vi.fn((action: () => Promise<void>) => action());
  const controller = new CarrierPickupPointModifyController(
    {
      carrierPickupPoint: read,
      updateCarrierPickupPoint: update,
      createCarrierPickupPoint: create,
    } as unknown as FulfillmentServiceInterface,
    { to } as unknown as NavigateServiceInterface,
    { allow } as unknown as NavigationBlockerServiceInterface,
  );
  const params = { carrierUuid: 'carrier', uuid: 'point' };
  const payload = { code: ' point ', name: ' Point ', address: ' Address ', instructions: ' ', enabled: true };
  const load = () => controller.loader({ params } as Parameters<CarrierPickupPointModifyController['loader']>[0]);
  const action = (value = payload) =>
    controller.action({ params, payload: value } as Parameters<CarrierPickupPointModifyController['action']>[0]);
  return { record, controller, update, create, to, allow, params, payload, load, action };
};

describe('CarrierPickupPointModifyController command delivery', () => {
  it('sends the loaded decimal version and normalized fields, then refreshes the list', async () => {
    const f = setup();
    await f.load();
    await f.action();
    expect(f.update).toHaveBeenCalledWith('carrier', 'point', {
      ...{ code: 'point', name: 'Point', address: 'Address', instructions: null, enabled: true },
      commandId: expect.any(String),
      expectedVersion: '9007199254740993',
    });
    expect(f.allow).toHaveBeenCalledOnce();
    expect(f.to).toHaveBeenCalledWith(CarrierPickupPointsRoute, {
      params: { carrierUuid: 'carrier' },
      replace: true,
      revalidate: true,
    });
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
      f.controller.action({ params: { ...f.params, uuid: 'other' }, payload: f.payload } as Parameters<
        CarrierPickupPointModifyController['action']
      >[0]),
    ).rejects.toThrow('заново');
    expect(f.update).not.toHaveBeenCalled();
  });

  it('creates a disabled-by-default record with an idempotent command', async () => {
    const f = setup();
    const params = { carrierUuid: 'carrier' };
    await f.controller.loader({ params } as Parameters<CarrierPickupPointModifyController['loader']>[0]);
    await f.controller.action({ params, payload: { ...f.payload, enabled: false } } as Parameters<
      CarrierPickupPointModifyController['action']
    >[0]);
    expect(f.create).toHaveBeenCalledWith('carrier', {
      ...{ code: 'point', name: 'Point', address: 'Address', instructions: null, enabled: true },
      enabled: false,
      commandId: expect.any(String),
    });
    expect(f.update).not.toHaveBeenCalled();
  });
});
