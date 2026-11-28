import { describe, expect, it, vi } from 'vitest';

import { Collector } from '@sellgar/app';
import type { NavigateServiceInterface, RouteQueryServiceInterface } from '@sellgar/app';
import { OrderPageEntity, type OrderServiceInterface } from '@library/domain';

import { OrderController } from '../order.controller.ts';

const page = (uuids: string[], nextToken: string | null) =>
  Object.assign(new OrderPageEntity(), { items: uuids.map((uuid) => ({ uuid })), meta: { nextToken } });

describe('Order list cursor collection', () => {
  it('collects unique rows and stops at the last cursor; resets on filter change', async () => {
    const getAll = vi
      .fn()
      .mockResolvedValueOnce(page(['first'], 'next'))
      .mockResolvedValueOnce(page(['first', 'second'], null))
      .mockResolvedValueOnce(page(['filtered'], null));
    const query = { status: 'paid' };
    const controller = new OrderController(
      { getAll } as unknown as OrderServiceInterface,
      {} as NavigateServiceInterface,
      { get: () => query } as unknown as RouteQueryServiceInterface,
      new Collector(),
    );
    expect((await controller.loader()).items.map((row) => row.uuid)).toEqual(['first']);
    expect((await controller.loader()).items.map((row) => row.uuid)).toEqual(['first', 'second']);
    await controller.loader();
    expect(getAll).toHaveBeenCalledTimes(2);
    expect(getAll.mock.calls[1][0]).toEqual({ status: 'paid', limit: 50, nextToken: 'next' });
    query.status = 'ready';
    expect((await controller.loader()).items.map((row) => row.uuid)).toEqual(['filtered']);
    expect(getAll.mock.calls[2][0]).toEqual({ status: 'ready', limit: 50, nextToken: undefined });
  });
});
