import { describe, expect, it, vi } from 'vitest';

import { ConflictException, type NavigateServiceInterface, type NavigationBlockerServiceInterface } from '@sellgar/app';

import type { FulfillmentServiceInterface, ShopServiceInterface } from '@library/domain';

import { ShopReceivingController } from '../shop-receiving.controller.ts';

const setup = () => {
  const methods = [
    { method: { code: 'pickup', name: 'Самовывоз' }, setting: null },
    { method: { code: 'courier', name: 'Курьерская доставка' }, setting: null },
  ];
  const points = Array.from({ length: 50 }, (_, index) => ({
    point: { uuid: `point-${index}`, name: `ПВЗ ${index}`, address: 'Адрес', enabled: true },
    setting: null,
  }));
  const readMethods = vi.fn().mockResolvedValue({ items: methods, meta: { nextToken: null } });
  const readPoints = vi.fn().mockResolvedValue({ items: points, meta: { nextToken: null } });
  const write = vi.fn().mockResolvedValue({});
  const navigate = vi.fn().mockResolvedValue(undefined);
  const controller = new ShopReceivingController(
    { findByUuid: vi.fn(async (uuid: string) => ({ uuid, name: 'Магазин' })) } as unknown as ShopServiceInterface,
    {
      shopMethodSettings: readMethods,
      shopPickupPointSettings: readPoints,
      saveShopSettings: write,
    } as unknown as FulfillmentServiceInterface,
    { to: navigate } as unknown as NavigateServiceInterface,
    { allow: async (operation: () => Promise<void>) => operation() } as unknown as NavigationBlockerServiceInterface,
  );
  const payload = {
    methodCodes: methods.map((item) => item.method.code),
    pickupPointUuids: points.map((item) => item.point.uuid),
  };
  const load = (shopUuid = 'shop') =>
    controller.loader({ params: { shopUuid } } as Parameters<ShopReceivingController['loader']>[0]);
  const action = (value = payload, shopUuid = 'shop') =>
    controller.action({ params: { shopUuid }, payload: value } as Parameters<ShopReceivingController['action']>[0]);

  return { controller, methods, points, readMethods, readPoints, write, navigate, payload, load, action };
};

describe('Shop receiving explicit selection save', () => {
  it('reads two system methods and 50 pickup points without mutation and saves their selection in one call', async () => {
    const f = setup();
    const data = await f.load();

    expect(data.methods).toHaveLength(2);
    expect(data.pickupPoints).toHaveLength(50);
    expect(f.write).not.toHaveBeenCalled();
    await f.action();
    expect(f.write).toHaveBeenCalledOnce();
    const [shopUuid, input] = f.write.mock.calls[0];

    expect(shopUuid).toBe('shop');
    expect(input.methods).toHaveLength(2);
    expect(input.pickupPoints).toHaveLength(50);
    expect(input.methods[0]).toEqual({ methodCode: 'pickup', expectedVersion: '0', enabled: true });
    expect(f.navigate).toHaveBeenCalledWith(expect.anything(), { replace: true, revalidate: true });
  });

  it('loads every cursor page before initial selection and only sends changed links', async () => {
    const f = setup();

    f.readMethods
      .mockResolvedValueOnce({
        items: [{ ...f.methods[0], setting: { enabled: true, version: '9007199254740993' } }],
        meta: { nextToken: 'second' },
      })
      .mockResolvedValueOnce({ items: [f.methods[1]], meta: { nextToken: null } });
    await f.load();
    expect(f.readMethods.mock.calls[1]).toEqual(['shop', { limit: 100, nextToken: 'second' }]);
    await f.action({ methodCodes: [], pickupPointUuids: [] });
    expect(f.write.mock.calls[0][1]).toMatchObject({
      methods: [{ methodCode: 'pickup', expectedVersion: '9007199254740993', enabled: false }],
      pickupPoints: [],
    });
  });

  it('does not save on cancel, no-op, foreign shop, or an unknown catalog identity', async () => {
    const f = setup();

    await f.load();
    await f.controller.close();
    await f.action({ methodCodes: [], pickupPointUuids: [] });
    await expect(f.action(f.payload, 'other')).rejects.toThrow('заново');
    await expect(f.action({ methodCodes: ['unknown'], pickupPointUuids: [] })).rejects.toThrow('неизвестные');
    expect(f.write).not.toHaveBeenCalled();
  });

  it('retries the captured command after lost response without silently changing the selection or version', async () => {
    const f = setup();

    await f.load();
    f.write.mockRejectedValueOnce(new Error('Lost response'));
    await expect(f.action()).rejects.toThrow('Lost response');
    expect(f.controller.awaitingConfirmation).toBe(true);
    await expect(f.action({ methodCodes: [], pickupPointUuids: [] })).rejects.toThrow('прежнего');
    f.readMethods.mockResolvedValueOnce({
      items: [{ ...f.methods[0], setting: { enabled: true, version: '99' } }, ...f.methods.slice(1)],
      meta: { nextToken: null },
    });
    await f.load();
    await f.action();
    expect(f.write.mock.calls[1]).toEqual(f.write.mock.calls[0]);
    expect(f.controller.awaitingConfirmation).toBe(false);
  });

  it('requires a fresh form after a version conflict and never reuses rejected versions', async () => {
    const f = setup();

    await f.load();
    f.write.mockRejectedValueOnce(new ConflictException());
    await expect(f.action()).rejects.toBeInstanceOf(ConflictException);
    expect(f.controller.requiresReopen).toBe(true);
    expect(f.controller.awaitingConfirmation).toBe(false);
    await expect(f.action()).rejects.toThrow('изменились');
    expect(f.write).toHaveBeenCalledOnce();
    expect(f.navigate).not.toHaveBeenCalled();
  });

  it('retains command identity if saving succeeded but navigation failed', async () => {
    const f = setup();

    await f.load();
    f.navigate.mockRejectedValueOnce(new Error('Navigation failed'));
    await expect(f.action()).rejects.toThrow('Navigation failed');
    await f.action();
    expect(f.write.mock.calls[1]).toEqual(f.write.mock.calls[0]);
  });
});
