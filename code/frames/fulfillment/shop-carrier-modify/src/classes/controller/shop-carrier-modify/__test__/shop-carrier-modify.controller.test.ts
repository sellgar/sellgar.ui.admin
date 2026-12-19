import { describe, expect, it, vi } from 'vitest';
import type { FulfillmentServiceInterface } from '@library/domain';
import type { NavigateServiceInterface, NavigationBlockerServiceInterface } from '@sellgar/app';
import { ShopCarrierModifyController } from '../shop-carrier-modify.controller.ts';

const setup = (existing = true) => {
  const save = vi.fn().mockResolvedValue({});
  const to = vi.fn().mockResolvedValue(undefined);
  const allow = vi.fn((action: () => Promise<void>) => action());
  const controller = new ShopCarrierModifyController(
    {
      shopCarrierSetting: vi
        .fn()
        .mockResolvedValue({
          carrier: { uuid: 'carrier', name: 'Carrier', enabled: false },
          setting: existing ? { shopUuid: 'shop', carrierUuid: 'carrier', version: '9007199254740993' } : null,
        }),
      setShopCarrier: save,
    } as unknown as FulfillmentServiceInterface,

    { to } as unknown as NavigateServiceInterface,
    { allow } as unknown as NavigationBlockerServiceInterface,
  );
  const params = { shopUuid: 'shop', carrierUuid: 'carrier' };
  const payload = { enabled: true };
  const load = () => controller.loader({ params } as Parameters<ShopCarrierModifyController['loader']>[0]);
  const action = (value = payload) =>
    controller.action({ params, payload: value } as Parameters<ShopCarrierModifyController['action']>[0]);
  return { controller, params, payload, save, to, allow, load, action };
};

describe('ShopCarrierModify shop command boundary', () => {
  it('keeps the exact loaded version, normalizes fields, and returns to the selected shop', async () => {
    const f = setup();
    await f.load();
    await f.action();
    expect(f.save).toHaveBeenCalledWith('shop', 'carrier', {
      ...{ enabled: true },
      commandId: expect.any(String),
      expectedVersion: '9007199254740993',
    });
    expect(f.allow).toHaveBeenCalledOnce();
    expect(f.to).toHaveBeenCalledWith(expect.anything(), {
      params: { shopUuid: 'shop' },
      replace: true,
      revalidate: true,
    });
  });

  it('reuses identity after an unknown result and rejects a changed intent', async () => {
    const f = setup();
    await f.load();
    f.save.mockRejectedValueOnce(new Error('Lost response'));
    await expect(f.action()).rejects.toThrow('Lost response');
    expect(f.to).not.toHaveBeenCalled();
    await expect(f.action({ ...f.payload, enabled: !f.payload.enabled })).rejects.toThrow(
      'Результат предыдущей отправки неизвестен',
    );
    expect(f.save).toHaveBeenCalledTimes(1);
    await f.action();
    expect(f.save.mock.calls[1]).toEqual(f.save.mock.calls[0]);
  });

  it('rejects an action for another shop before sending anything', async () => {
    const f = setup();
    await f.load();
    await expect(
      f.controller.action({ params: { ...f.params, shopUuid: 'other' }, payload: f.payload } as Parameters<
        ShopCarrierModifyController['action']
      >[0]),
    ).rejects.toThrow('заново');
    expect(f.save).not.toHaveBeenCalled();
  });

  it('uses version zero only when creating the first setting', async () => {
    const f = setup(false);
    await f.load();
    expect(f.save).not.toHaveBeenCalled();
    await f.action();
    expect(f.save.mock.calls[0].at(-1).expectedVersion).toBe('0');
  });
});
