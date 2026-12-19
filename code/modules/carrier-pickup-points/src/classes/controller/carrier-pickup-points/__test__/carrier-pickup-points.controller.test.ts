import { describe, expect, it, vi } from 'vitest';
import type { FulfillmentServiceInterface, CarrierPickupPointPageEntity } from '@library/domain';
import { Collector } from '@sellgar/app';
import { CarrierPickupPointsController } from '../carrier-pickup-points.controller.ts';

const setup = () => {
  const fetch = vi.fn();
  const controller = new CarrierPickupPointsController(
    {
      carrier: vi.fn().mockResolvedValue({ uuid: 'carrier' }),
      carrierPickupPoints: fetch,
    } as unknown as FulfillmentServiceInterface,
    new Collector<CarrierPickupPointPageEntity, { nextToken: string | null }>(),
  );
  const load = () =>
    controller.loader({ params: { carrierUuid: 'carrier' } } as Parameters<CarrierPickupPointsController['loader']>[0]);
  return { fetch, controller, load };
};

describe('CarrierPickupPoints cursor pages', () => {
  it('appends pages, deduplicates overlapping identifiers, and stops at the end', async () => {
    const f = setup();
    f.fetch.mockResolvedValueOnce({
      items: [{ uuid: 'first', name: 'Old' }],
      meta: { limit: 50, nextToken: 'cursor' },
    });
    f.fetch.mockResolvedValueOnce({
      items: [{ uuid: 'first', name: 'New' }, { uuid: 'second' }],
      meta: { limit: 50, nextToken: null },
    });
    await f.load();
    expect(f.controller.hasMore).toBe(true);
    const result = await f.load();
    expect(result.points.items).toEqual([{ uuid: 'first', name: 'New' }, { uuid: 'second' }]);
    expect(f.fetch).toHaveBeenLastCalledWith('carrier', { limit: 50, nextToken: 'cursor' });
    expect(f.controller.hasMore).toBe(false);
    await f.load();
    expect(f.fetch).toHaveBeenCalledTimes(2);
  });

  it('retains the last accepted cursor and rows when loading the next page fails', async () => {
    const f = setup();
    f.fetch.mockResolvedValueOnce({ items: [{ uuid: 'first' }], meta: { limit: 50, nextToken: 'cursor' } });
    await f.load();
    f.fetch.mockRejectedValueOnce(new Error('Unavailable'));
    await expect(f.load()).rejects.toThrow('Unavailable');
    expect(f.controller.hasMore).toBe(true);
    f.fetch.mockResolvedValueOnce({ items: [{ uuid: 'second' }], meta: { limit: 50, nextToken: null } });
    const result = await f.load();
    expect(result.points.items).toEqual([{ uuid: 'first' }, { uuid: 'second' }]);
    expect(f.fetch.mock.calls[2]).toEqual(f.fetch.mock.calls[1]);
  });
});
