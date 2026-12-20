import { describe, expect, it, vi } from 'vitest';
import { Collector, ConflictException, type NavigateServiceInterface } from '@sellgar/app';
import type { FulfillmentServiceInterface } from '@library/domain';

import { ShopMethodsController } from '../shop-methods.controller.ts';

const setup = () => {
  const item = { method: { code: 'record', name: 'Record', enabled: true }, setting: null };
  const read = vi.fn().mockResolvedValue({ items: [item], meta: { limit: 50, nextToken: null } });
  const write = vi.fn().mockResolvedValue({ version: '1' });
  const revalidate = vi.fn().mockResolvedValue(undefined);
  const controller = new ShopMethodsController(
    { shopMethodSettings: read, setShopOption: write } as unknown as FulfillmentServiceInterface,
    { to: revalidate } as unknown as NavigateServiceInterface,
    new Collector(),
  );
  const params = { shopUuid: 'shop' };
  const payload = { identity: 'record', enabled: true };
  const load = (shopUuid = 'shop') =>
    controller.loader({ params: { shopUuid } } as Parameters<ShopMethodsController['loader']>[0]);
  const action = (value = payload, shopUuid = 'shop') =>
    controller.action({ params: { shopUuid }, payload: value } as Parameters<ShopMethodsController['action']>[0]);
  return { controller, read, write, revalidate, params, payload, load, action };
};

describe('ShopMethods shared-catalog assignment', () => {
  it('connects a record with version zero and refreshes the owner list after success', async () => {
    const f = setup();
    await f.load();
    await f.action();
    expect(f.write).toHaveBeenCalledWith('shop', 'record', {
      commandId: expect.any(String),
      expectedVersion: '0',
      enabled: true,
    });
    expect(f.controller.retryPayload).toBeUndefined();
    expect(f.revalidate).toHaveBeenCalledOnce();
  });

  it('retries the same command after a lost response even if a later read shows a newer version', async () => {
    const f = setup();
    await f.load();
    f.write.mockRejectedValueOnce(new Error('Lost response'));
    await expect(f.action()).rejects.toThrow('Lost response');
    expect(f.controller.retryPayload).toEqual(f.payload);
    await expect(f.action({ ...f.payload, enabled: false })).rejects.toThrow('предыдущее');
    await f.controller.refresh();
    f.read.mockResolvedValue({
      items: [{ method: { code: 'record' }, setting: { enabled: true, version: '9007199254740993' } }],
      meta: { limit: 50, nextToken: null },
    });
    await f.load();
    await f.action();
    expect(f.write.mock.calls[1]).toEqual(f.write.mock.calls[0]);
    expect(f.controller.retryPayload).toBeUndefined();
  });

  it('does not send a mutation for another shop or an unloaded catalog record', async () => {
    const f = setup();
    await f.load();
    await expect(f.action(f.payload, 'other-shop')).rejects.toThrow('заново');
    await expect(f.action({ ...f.payload, identity: 'unknown' })).rejects.toThrow('Обновите');
    expect(f.write).not.toHaveBeenCalled();
  });

  it('releases command identity after a known rejection and keeps errors visible', async () => {
    const f = setup();
    await f.load();
    f.write.mockRejectedValueOnce(new ConflictException());
    await expect(f.action()).rejects.toBeInstanceOf(ConflictException);
    expect(f.controller.retryPayload).toBeUndefined();
    expect(f.revalidate).not.toHaveBeenCalled();
    await f.action();
    expect(f.write.mock.calls[1][2].commandId).not.toBe(f.write.mock.calls[0][2].commandId);
  });

  it('ends pagination and starts over when switching shops', async () => {
    const f = setup();
    await f.load();
    await f.load();
    expect(f.read).toHaveBeenCalledOnce();
    expect(f.controller.hasMore).toBe(false);
    await f.load('second-shop');
    expect(f.read).toHaveBeenLastCalledWith('second-shop', { limit: 50, nextToken: undefined });
  });
});
