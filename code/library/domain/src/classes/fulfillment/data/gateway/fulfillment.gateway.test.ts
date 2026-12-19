import { createRuntimeContext } from '../../../../../../../test/runtime-context.fixture';

import axios, { type AxiosAdapter, type InternalAxiosRequestConfig } from 'axios';
import type { RequestExecutorInterface, RequestOperation } from '@sellgar/app';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ConfigInterface } from '../../../../infrastructure/config/config.interface.ts';
import type { DeviceServiceInterface } from '../../../../infrastructure/device/service/device-service.interface.ts';
import { FulfillmentService } from '../../application/fulfillment.service.ts';
import { FulfillmentGateway } from './fulfillment.gateway.ts';

const uuid = '6e12f78a-ab0d-4bbe-bc6e-af67c15da75d';
const shopUuid = 'a7bded5f-24ee-4d2a-b13f-2436f4f5337f';
const commandId = 'fb5713a5-6ff2-45b8-95be-41e6645fb58d';
const version = '9007199254740993';
const dates = { createdAt: '2026-12-19T12:00:00.000Z', updatedAt: '2026-12-19T12:00:00.000Z' };
const carrier = { uuid, code: 'post', name: 'Почта', enabled: false, version, ...dates };

describe('Fulfillment frontend domain through HTTP transport', () => {
  const previousAdapter = axios.defaults.adapter;
  let response: unknown;
  let requests: InternalAxiosRequestConfig[];
  let service: FulfillmentService;

  beforeEach(() => {
    requests = [];
    response = carrier;
    axios.defaults.adapter = (async (config) => {
      requests.push(config);
      return { config, data: response, headers: {}, status: 200, statusText: 'OK' };
    }) satisfies AxiosAdapter;
    const executor = {
      run: vi.fn(async (_options, operation: RequestOperation<unknown>) =>
        operation({ ...createRuntimeContext(), signal: new AbortController().signal }),
      ),
    } as unknown as RequestExecutorInterface;
    service = new FulfillmentService(
      new FulfillmentGateway(
        { get: () => 'http://localhost:4020' } as unknown as ConfigInterface,
        { getUniqueId: () => 'fulfillment-test-device' } as DeviceServiceInterface,
        executor,
      ),
    );
  });

  afterEach(() => {
    axios.defaults.adapter = previousAdapter;
    vi.restoreAllMocks();
  });

  it('loads cursor pages with disabled records and exact string versions', async () => {
    response = {
      items: [{ ...carrier, privateField: 'hidden' }],
      meta: { limit: 5, nextToken: 'next' },
      totalRows: 100,
    };
    const result = await service.carriers({ limit: 5, nextToken: 'previous' });
    expect(requests[0].url).toBe('http://localhost:4020/v1/fulfillment/carriers');
    expect(requests[0].params).toEqual({ limit: 5, nextToken: 'previous' });
    expect(result.items[0].version).toBe(version);
    expect(result.items[0].enabled).toBe(false);
    expect(result.items[0]).not.toHaveProperty('privateField');
    expect(result).not.toHaveProperty('totalRows');
    expect(result.meta).toEqual({ limit: 5, nextToken: 'next' });
  });

  it('sends the stable command and version, stripping fields outside the published body', async () => {
    await service.updateCarrier(uuid, {
      commandId,
      expectedVersion: version,
      name: ' Почта ',
      enabled: false,
      actorUuid: shopUuid,
    } as Parameters<typeof service.updateCarrier>[1]);
    expect(requests[0].method).toBe('patch');
    expect(requests[0].url).toBe(`http://localhost:4020/v1/fulfillment/carriers/${uuid}`);
    expect(JSON.parse(requests[0].data)).toEqual({
      commandId,
      expectedVersion: version,
      name: 'Почта',
      enabled: false,
    });
    expect(requests[0].headers.get('X-Device-Id')).toBe('fulfillment-test-device');
    expect(requests[0].withCredentials).toBe(true);
  });

  it('preserves pickup-address identity and scopes updates to the shop and point', async () => {
    response = {
      uuid,
      shopUuid,
      addressUuid: commandId,
      name: 'Пункт',
      instructions: null,
      enabled: true,
      version,
      ...dates,
    };
    await service.updatePickupPoint(shopUuid, uuid, {
      commandId,
      expectedVersion: version,
      addressUuid: commandId,
      name: 'Пункт',
      enabled: true,
    });
    expect(requests[0].url).toBe(`http://localhost:4020/v1/fulfillment/shops/${shopUuid}/pickup-points/${uuid}`);
    expect(JSON.parse(requests[0].data)).toMatchObject({ commandId, expectedVersion: version, addressUuid: commandId });
    expect(JSON.parse(requests[0].data)).not.toHaveProperty('shopUuid');
  });

  it('supports first per-shop configuration with version zero', async () => {
    response = {
      uuid,
      shopUuid,
      methodCode: 'pickup',
      name: 'Самовывоз',
      enabled: true,
      sortOrder: 0,
      version: '1',
      ...dates,
    };
    const result = await service.setShopOption(shopUuid, 'pickup', {
      commandId,
      expectedVersion: '0',
      name: 'Самовывоз',
      enabled: true,
      sortOrder: 0,
    });
    expect(requests[0].method).toBe('put');
    expect(requests[0].url).toBe(`http://localhost:4020/v1/fulfillment/shops/${shopUuid}/options/pickup`);
    expect(result.version).toBe('1');
  });

  it('validates nested page entities before returning them', async () => {
    response = { items: [{ ...carrier, version: 1 }], meta: { limit: 5, nextToken: null } };
    await expect(service.carriers()).rejects.toBeDefined();
  });

  it('validates finite method arrays and does not accept arbitrary new algorithms', async () => {
    const method = { code: 'pickup', name: 'Самовывоз', enabled: true, version, ...dates };
    response = [method];
    expect(await service.methods()).toEqual([method]);
    response = [{ ...method, code: 'teleport' }];
    await expect(service.methods()).rejects.toBeDefined();
    response = { items: [method] };
    await expect(service.methods()).rejects.toThrow('Некорректный ответ');
  });

  it.each(['', 'invalid', '../carriers'])('rejects invalid route identifier %s without transport', async (value) => {
    await expect(service.carrier(value)).rejects.toThrow('Некорректный идентификатор');
    expect(requests).toHaveLength(0);
  });

  it('rejects a non-string expected version before transport', async () => {
    await expect(
      service.updateCarrier(uuid, {
        commandId,
        expectedVersion: 1,
        name: 'Почта',
        enabled: false,
      } as unknown as Parameters<typeof service.updateCarrier>[1]),
    ).rejects.toBeDefined();
    expect(requests).toHaveLength(0);
  });

  it('keeps retired source addresses available to the administrative form without inventing new ones', async () => {
    const address = {
      uuid,
      shopUuid,
      type: 'pickup',
      address: 'Прежний адрес',
      comment: null,
      present: false,
      sourceVersion: version,
    };
    response = { items: [address], meta: { limit: 50, nextToken: null } };
    const result = await service.shopAddresses(shopUuid);
    expect(result.items).toEqual([address]);
    expect(requests[0].url).toBe(`http://localhost:4020/v1/fulfillment/shops/${shopUuid}/addresses`);
  });
  it('keeps a nullable shop carrier setting and validates scoped list/detail responses', async () => {
    response = { items: [{ carrier, setting: null }], meta: { limit: 2, nextToken: 'next' } };
    const page = await service.shopCarrierSettings(shopUuid, { limit: 2, nextToken: 'previous' });
    expect(page.items[0].setting).toBeNull();
    expect(requests[0].url).toBe(`http://localhost:4020/v1/fulfillment/shops/${shopUuid}/carrier-settings`);
    expect(requests[0].params).toEqual({ limit: 2, nextToken: 'previous' });
    response = { carrier, setting: null };
    expect((await service.shopCarrierSetting(shopUuid, uuid)).carrier.version).toBe(version);
    expect(requests[1].url).toBe(`http://localhost:4020/v1/fulfillment/shops/${shopUuid}/carrier-settings/${uuid}`);
    response = { carrier };
    await expect(service.shopCarrierSetting(shopUuid, uuid)).rejects.toBeDefined();
  });

  it('retains the address projection for point detail and paginated list reads', async () => {
    const address = {
      uuid: commandId,
      shopUuid,
      type: 'pickup',
      address: 'Address',
      comment: null,
      present: false,
      sourceVersion: version,
    };
    const point = {
      uuid,
      shopUuid,
      addressUuid: commandId,
      name: 'Point',
      instructions: null,
      enabled: false,
      version,
      ...dates,
    };
    response = { ...point, address: { ...address, privateField: 'hidden' } };
    const detail = await service.pickupPoint(shopUuid, uuid);
    expect(detail.address).toMatchObject(address);
    expect(detail.address).not.toHaveProperty('privateField');
    response = { items: [{ ...point, address }], meta: { limit: 50, nextToken: null } };
    expect((await service.pickupPoints(shopUuid)).items[0].address.present).toBe(false);
    response = point;
    await expect(service.pickupPoint(shopUuid, uuid)).rejects.toBeDefined();
  });
});
