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
const point = { uuid, name: 'Общий ПВЗ', address: 'Адрес ПВЗ', instructions: null, enabled: false, version, ...dates };
const method = { code: uuid, name: 'Получение у стойки', enabled: true, version, ...dates };

describe('Fulfillment frontend domain through HTTP transport', () => {
  const previousAdapter = axios.defaults.adapter;
  let response: unknown;
  let requests: InternalAxiosRequestConfig[];
  let service: FulfillmentService;

  beforeEach(() => {
    requests = [];
    response = point;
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

  it('loads cursor pages with disabled records and exact versions', async () => {
    response = { items: [{ ...point, privateField: true }], meta: { limit: 5, nextToken: 'next' } };
    const result = await service.pickupPoints({ limit: 5, nextToken: 'previous' });
    expect(requests[0].url).toBe('http://localhost:4020/v1/fulfillment/pickup-points');
    expect(requests[0].params).toEqual({ limit: 5, nextToken: 'previous' });
    expect(result.items[0].version).toBe(version);
    expect(result.items[0].enabled).toBe(false);
    expect(result.items[0]).not.toHaveProperty('privateField');
  });

  it('creates a standalone point, stripping shop/carrier/address references', async () => {
    await service.createPickupPoint({
      commandId,
      name: ' ПВЗ ',
      address: ' Адрес ',
      enabled: false,
      shopUuid,
      carrierUuid: uuid,
      addressUuid: uuid,
    } as Parameters<typeof service.createPickupPoint>[0]);
    expect(requests[0].url).toBe('http://localhost:4020/v1/fulfillment/pickup-points');
    expect(JSON.parse(requests[0].data)).toEqual({
      commandId,
      name: 'ПВЗ',
      address: 'Адрес',
      enabled: false,
      instructions: null,
    });
    expect(requests[0].withCredentials).toBe(true);
    expect(requests[0].headers.get('X-Device-Id')).toBe('fulfillment-test-device');
  });

  it('preserves command and version on a standalone point update', async () => {
    await service.updatePickupPoint(uuid, {
      commandId,
      expectedVersion: version,
      name: point.name,
      address: point.address,
      enabled: true,
    });
    expect(requests[0].url).toBe(`http://localhost:4020/v1/fulfillment/pickup-points/${uuid}`);
    expect(JSON.parse(requests[0].data)).toMatchObject({ commandId, expectedVersion: version });
  });

  it('supports arbitrary method identities and method creation', async () => {
    response = method;
    await service.createMethod({ commandId, name: method.name, enabled: true });
    expect(JSON.parse(requests[0].data)).toEqual({ commandId, name: method.name, enabled: true });
    await service.method(method.code);
    expect(requests[1].url).toBe(`http://localhost:4020/v1/fulfillment/methods/${method.code}`);
  });

  it('submits both selection deltas once and validates nested command/result fields', async () => {
    const input = {
      commandId,
      methods: [{ methodCode: 'pickup', expectedVersion: version, enabled: false }],
      pickupPoints: [{ pickupPointUuid: uuid, expectedVersion: '0', enabled: true }],
    };
    response = { shopUuid, methods: [], pickupPoints: [], privateField: true };
    const result = await service.saveShopSettings(shopUuid, input);
    expect(requests).toHaveLength(1);
    expect(requests[0].method).toBe('put');
    expect(requests[0].url).toBe(`http://localhost:4020/v1/fulfillment/shops/${shopUuid}/settings`);
    expect(JSON.parse(requests[0].data)).toEqual(input);
    expect(result).not.toHaveProperty('privateField');
    await expect(
      service.saveShopSettings(shopUuid, { ...input, methods: [{ ...input.methods[0], expectedVersion: '-1' }] }),
    ).rejects.toBeDefined();
    expect(requests).toHaveLength(1);
    response = { shopUuid, methods: [{ version: 1 }], pickupPoints: [] };
    await expect(service.saveShopSettings(shopUuid, input)).rejects.toBeDefined();
  });

  it('keeps shop assignments separate from catalog fields', async () => {
    response = { uuid, shopUuid, pickupPointUuid: uuid, enabled: true, version, ...dates };
    await service.setShopPickupPoint(shopUuid, uuid, {
      commandId,
      expectedVersion: '0',
      enabled: true,
      address: 'Must not leak',
    } as Parameters<typeof service.setShopPickupPoint>[2]);
    expect(requests[0].url).toBe(`http://localhost:4020/v1/fulfillment/shops/${shopUuid}/pickup-points/${uuid}`);
    expect(JSON.parse(requests[0].data)).toEqual({ commandId, expectedVersion: '0', enabled: true });
  });

  it('retains absent assignments and rejects malformed nested catalog responses', async () => {
    response = { items: [{ point, setting: null }], meta: { limit: 5, nextToken: null } };
    expect((await service.shopPickupPointSettings(shopUuid)).items[0].setting).toBeNull();
    response = { point, setting: undefined };
    await expect(service.shopPickupPointSetting(shopUuid, uuid)).rejects.toBeDefined();
    response = { method, setting: null };
    expect((await service.shopMethodSetting(shopUuid, method.code)).method.name).toBe(method.name);
  });

  it('rejects an invalid outgoing command before HTTP', async () => {
    await expect(
      service.createPickupPoint({ commandId, name: 'ПВЗ', address: ' ', enabled: true }),
    ).rejects.toBeDefined();
    expect(requests).toHaveLength(0);
  });
});
