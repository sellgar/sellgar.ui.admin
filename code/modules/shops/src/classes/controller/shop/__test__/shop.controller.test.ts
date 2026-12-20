import { ShopResultEntity, type FulfillmentServiceInterface, type ShopServiceInterface } from '@library/domain';
import { Collector, type RouteQueryServiceInterface } from '@sellgar/app';
import { describe, expect, it, vi } from 'vitest';

import type { ShopListData } from '../data/shop-list.data.ts';
import { ShopController } from '../shop.controller.ts';

type Item = ShopResultEntity['items'][number];

const page = (keys: string[], nextToken: string | null) =>
  Object.assign(new ShopResultEntity(), {
    items: keys.map((key) => ({ uuid: key }) as Item),
    meta: { limit: 50, nextToken },
  });
const ids = (result: ShopListData) => result.items.map((item) => item.uuid);

const setup = () => {
  const read = vi.fn();
  const summaries = vi.fn().mockResolvedValue([]);
  const service = { findAll: read } as unknown as ShopServiceInterface;
  const collector = new Collector<ShopListData, { nextToken: string | null; queryKey: string }>();
  const get = vi.fn(() => ({}));
  const query = { get } as unknown as RouteQueryServiceInterface;
  return {
    controller: new ShopController(
      { shopSummaries: summaries } as unknown as FulfillmentServiceInterface,
      service,
      query,
      collector,
    ),
    read,
    summaries,
    collector,
    get,
  };
};

describe('ShopController cursor collection', () => {
  it('накапливает порции и передаёт nextToken следующему запросу', async () => {
    const f = setup();
    f.read.mockResolvedValueOnce(page(['first'], 'next')).mockResolvedValueOnce(page(['second'], null));
    expect(ids(await f.controller.loader())).toEqual(['first']);
    expect(f.controller.hasMore).toBe(true);
    expect(f.read).toHaveBeenNthCalledWith(1, { limit: 50, nextToken: undefined });
    const result = await f.controller.loader();
    expect(ids(result)).toEqual(['first', 'second']);
    expect(result.meta).toEqual({ limit: 50, nextToken: null });
    expect(f.read).toHaveBeenLastCalledWith({ limit: 50, nextToken: 'next' });
    expect(f.controller.hasMore).toBe(false);
  });

  it('не запрашивает страницу после nextToken=null', async () => {
    const f = setup();
    f.read.mockResolvedValue(page(['only'], null));
    await f.controller.loader();
    expect(ids(await f.controller.loader())).toEqual(['only']);
    expect(f.read).toHaveBeenCalledOnce();
  });

  it('продолжает после пустой порции, если сервер вернул токен', async () => {
    const f = setup();
    f.read.mockResolvedValueOnce(page([], 'next')).mockResolvedValueOnce(page(['last'], null));
    expect(ids(await f.controller.loader())).toEqual([]);
    expect(f.controller.hasMore).toBe(true);
    expect(ids(await f.controller.loader())).toEqual(['last']);
  });

  it('сохраняет курсор и накопленные строки при ошибке догрузки', async () => {
    const f = setup();
    const failure = new Error('unavailable');
    f.read
      .mockResolvedValueOnce(page(['first'], 'next'))
      .mockRejectedValueOnce(failure)
      .mockResolvedValueOnce(page(['second'], null));
    await f.controller.loader();
    await expect(f.controller.loader()).rejects.toBe(failure);
    expect(f.controller.hasMore).toBe(true);
    expect(ids(await f.controller.loader())).toEqual(['first', 'second']);
    expect(f.read.mock.calls.slice(1).map((args) => args[0].nextToken)).toEqual(['next', 'next']);
  });

  it('не дублирует сущность на границе страниц', async () => {
    const f = setup();
    f.read.mockResolvedValueOnce(page(['same'], 'next')).mockResolvedValueOnce(page(['same', 'last'], null));
    await f.controller.loader();
    expect(ids(await f.controller.loader())).toEqual(['same', 'last']);
  });

  it('объединяет одновременные запросы одной порции', async () => {
    const f = setup();
    f.read.mockResolvedValue(page(['only'], 'next'));
    const [first, second] = await Promise.all([f.controller.loader(), f.controller.loader()]);
    expect(ids(first)).toEqual(['only']);
    expect(ids(second)).toEqual(['only']);
    expect(f.read).toHaveBeenCalledOnce();
  });

  it('после reset начинает с первой порции', async () => {
    const f = setup();
    f.read.mockResolvedValueOnce(page(['old'], 'next')).mockResolvedValueOnce(page(['fresh'], null));
    await f.controller.loader();
    f.collector.reset();
    expect(ids(await f.controller.loader())).toEqual(['fresh']);
    expect(f.read.mock.calls.map((args) => args[0].nextToken)).toEqual([undefined, undefined]);
  });

  it('начинает новую выборку при изменении фильтра и возвращении к прежнему', async () => {
    const f = setup();
    f.read
      .mockResolvedValueOnce(page(['old'], 'next'))
      .mockResolvedValueOnce(page(['changed'], null))
      .mockResolvedValueOnce(page(['restored'], null));
    f.get.mockReturnValue({ term: 'old' });
    await f.controller.loader();
    f.get.mockReturnValue({ term: 'changed' });
    expect(ids(await f.controller.loader())).toEqual(['changed']);
    f.get.mockReturnValue({ term: 'old' });
    expect(ids(await f.controller.loader())).toEqual(['restored']);
    expect(f.read.mock.calls.map((args) => args[0].nextToken)).toEqual([undefined, undefined, undefined]);
  });
  it('loads receiving names once per page and keeps shops visible if Fulfillment is unavailable', async () => {
    const f = setup();
    f.read.mockResolvedValueOnce(page(['first', 'second'], 'next')).mockResolvedValueOnce(page(['third'], null));
    const summary = {
      shopUuid: 'first',
      ready: true,
      methodCount: 1,
      methodNames: ['Способ'],
      pointCount: 0,
      pointNames: [],
    };
    f.summaries.mockResolvedValueOnce([summary]).mockRejectedValueOnce(new Error('Fulfillment unavailable'));
    const first = await f.controller.loader();
    expect(f.summaries).toHaveBeenCalledWith(['first', 'second']);
    expect(first.items[0].receiving).toEqual(summary);
    const second = await f.controller.loader();
    expect(second.items.map((item) => item.uuid)).toEqual(['first', 'second', 'third']);
    expect(second.items[2].receiving).toBeUndefined();
    expect(f.summaries).toHaveBeenCalledTimes(2);
  });
});
