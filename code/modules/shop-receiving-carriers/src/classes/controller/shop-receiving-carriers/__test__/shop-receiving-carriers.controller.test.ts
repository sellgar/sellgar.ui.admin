import { describe, expect, it, vi } from 'vitest';
import type { ShopServiceInterface, FulfillmentServiceInterface, ShopCarrierSettingPageEntity } from '@library/domain';
import { Collector } from '@sellgar/app';
import { ShopReceivingCarriersController } from '../shop-receiving-carriers.controller.ts';

const setup = () => {
  const fetch = vi.fn();
  const controller = new ShopReceivingCarriersController(
    { shopCarrierSettings: fetch } as unknown as FulfillmentServiceInterface,
    { findByUuid: vi.fn().mockResolvedValue({ uuid: 'shop' }) } as unknown as ShopServiceInterface,
    new Collector<ShopCarrierSettingPageEntity, { nextToken: string | null }>(),
  );
  const load = () =>
    controller.loader({ params: { shopUuid: 'shop' } } as Parameters<ShopReceivingCarriersController['loader']>[0]);
  return { fetch, controller, load };
};

describe('ShopReceivingCarriers cursor pages', () => {
  it('appends pages, deduplicates overlapping identifiers, and stops at the end', async () => {
    const f = setup();
    f.fetch.mockResolvedValueOnce({
      items: [{ carrier: { uuid: 'first' }, name: 'Old' }],
      meta: { limit: 50, nextToken: 'cursor' },
    });
    f.fetch.mockResolvedValueOnce({
      items: [{ carrier: { uuid: 'first' }, name: 'New' }, { carrier: { uuid: 'second' } }],
      meta: { limit: 50, nextToken: null },
    });
    await f.load();
    expect(f.controller.hasMore).toBe(true);
    const result = await f.load();
    expect(result.page.items).toEqual([{ carrier: { uuid: 'first' }, name: 'New' }, { carrier: { uuid: 'second' } }]);
    expect(f.fetch).toHaveBeenLastCalledWith('shop', { limit: 50, nextToken: 'cursor' });
    expect(f.controller.hasMore).toBe(false);
    await f.load();
    expect(f.fetch).toHaveBeenCalledTimes(2);
  });

  it('retains the last accepted cursor and rows when loading the next page fails', async () => {
    const f = setup();
    f.fetch.mockResolvedValueOnce({
      items: [{ carrier: { uuid: 'first' } }],
      meta: { limit: 50, nextToken: 'cursor' },
    });
    await f.load();
    f.fetch.mockRejectedValueOnce(new Error('Unavailable'));
    await expect(f.load()).rejects.toThrow('Unavailable');
    expect(f.controller.hasMore).toBe(true);
    f.fetch.mockResolvedValueOnce({ items: [{ carrier: { uuid: 'second' } }], meta: { limit: 50, nextToken: null } });
    const result = await f.load();
    expect(result.page.items).toEqual([{ carrier: { uuid: 'first' } }, { carrier: { uuid: 'second' } }]);
    expect(f.fetch.mock.calls[2]).toEqual(f.fetch.mock.calls[1]);
  });
});
