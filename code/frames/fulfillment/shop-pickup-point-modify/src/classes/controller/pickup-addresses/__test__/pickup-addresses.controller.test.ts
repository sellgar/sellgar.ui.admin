import { expect, it, vi } from 'vitest';
import { Collector } from '@sellgar/app';
import type { FulfillmentServiceInterface, ShopPickupAddressPageEntity } from '@library/domain';
import { PickupAddressesController } from '../pickup-addresses.controller.ts';

it('pages address projections for the selected shop without reloading an edited point', async () => {
  const shopAddresses = vi
    .fn()
    .mockResolvedValueOnce({ items: [{ uuid: 'removed', present: false }], meta: { limit: 50, nextToken: 'cursor' } })
    .mockRejectedValueOnce(new Error('Unavailable'))
    .mockResolvedValueOnce({ items: [{ uuid: 'current', present: true }], meta: { limit: 50, nextToken: null } });
  const pickupPoint = vi.fn();
  const controller = new PickupAddressesController(
    { shopAddresses, pickupPoint } as unknown as FulfillmentServiceInterface,
    new Collector<ShopPickupAddressPageEntity, { nextToken: string | null }>(),
  );
  const args = { params: { shopUuid: 'shop' } } as Parameters<PickupAddressesController['loader']>[0];
  await controller.loader(args);
  await expect(controller.loader(args)).rejects.toThrow('Unavailable');
  const page = await controller.loader(args);
  expect(page.items).toEqual([
    { uuid: 'removed', present: false },
    { uuid: 'current', present: true },
  ]);
  expect(shopAddresses.mock.calls[1]).toEqual(['shop', { limit: 50, nextToken: 'cursor' }]);
  expect(shopAddresses.mock.calls[2]).toEqual(shopAddresses.mock.calls[1]);
  expect(pickupPoint).not.toHaveBeenCalled();
  expect(controller.hasMore).toBe(false);
});
