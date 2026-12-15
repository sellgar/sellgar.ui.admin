import { createRuntimeContext } from '../../../../../../../test/runtime-context.fixture';

import axios, { type AxiosAdapter, type InternalAxiosRequestConfig } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { RequestExecutorInterface, RequestOperation } from '@sellgar/app';

import type { ConfigInterface } from '../../../../infrastructure/config/config.interface.ts';
import type { DeviceServiceInterface } from '../../../../infrastructure/device/service/device-service.interface.ts';
import { OrderGateway } from './order.gateway.ts';
import { OrderService } from '../../application/order.service.ts';

const UUID = '6e12f78a-ab0d-4bbe-bc6e-af67c15da75d';
const DETAIL = {
  uuid: UUID,
  externalUuid: '7K3M-9R2D',
  version: '9007199254740993',
  status: 'paid',
  snapshotVersion: 1,
  snapshot: { shop: { uuid: UUID, name: 'Центр' }, currencyCode: 'RUB', items: [], itemsTotal: '9007199254740993.50' },
  email: null,
  phone: null,
  paymentUuid: UUID,
  paymentProvider: 'test',
  paymentDueAt: null,
  failureCode: null,
  management: {
    items: [],
    currentTotal: '9007199254740993.50',
    paidAmount: '9007199254740993.50',
    refundedAmount: '0.00',
    refundPendingAmount: '0.00',
    refundDueAmount: '0.00',
    inProcess: false,
  },
  operations: [],
  createdAt: '2026-11-28T00:00:00.000Z',
  updatedAt: '2026-11-28T00:00:00.000Z',
};

describe('Order domain HTTP boundary', () => {
  const previousAdapter = axios.defaults.adapter;
  let requests: InternalAxiosRequestConfig[];
  let response: unknown;
  let service: OrderService;
  beforeEach(() => {
    requests = [];
    response = DETAIL;
    axios.defaults.adapter = (async (config) => {
      requests.push(config);
      return { config, data: response, headers: {}, status: 200, statusText: 'OK' };
    }) satisfies AxiosAdapter;
    const executor = {
      run: vi.fn(async (_options, operation: RequestOperation<unknown>) =>
        operation({ ...createRuntimeContext(), signal: new AbortController().signal }),
      ),
    } as unknown as RequestExecutorInterface;
    service = new OrderService(
      new OrderGateway(
        { get: () => '/api/admin' } as unknown as ConfigInterface,
        { getUniqueId: () => 'test-device' } as DeviceServiceInterface,
        executor,
      ),
    );
  });
  afterEach(() => {
    axios.defaults.adapter = previousAdapter;
    vi.restoreAllMocks();
  });
  it('preserves string versions, exact totals and nullable old contacts', async () => {
    const detail = await service.findByUuid(UUID);
    expect(detail.version).toBe('9007199254740993');
    expect(detail.management.currentTotal).toBe('9007199254740993.50');
    expect(detail.phone).toBeNull();
  });
  it.each(['partially_returned', 'returned'])('accepts %s in list, detail and filters', async (status) => {
    response = { ...DETAIL, status };
    expect((await service.findByUuid(UUID)).status).toBe(status);
    response = { items: [{ ...DETAIL, status }], meta: { nextToken: null } };
    expect((await service.getAll({ status, limit: 50 })).items[0].status).toBe(status);
    expect(requests[1].params.status).toBe(status);
  });

  it('forwards search and nextToken without total/offset', async () => {
    response = { items: [DETAIL], meta: { nextToken: null } };
    const page = await service.getAll({ search: 'Тарелка', limit: 50, nextToken: 'next' });
    expect(requests[0].params).toEqual(expect.objectContaining({ search: 'Тарелка', limit: 50, nextToken: 'next' }));
    expect(page.meta.nextToken).toBeNull();
    expect(page.meta).not.toHaveProperty('total');
  });

  it('preserves the projected customer profile in list and detail without extra requests', async () => {
    const owner = { kind: 'user', user: { name: 'Иван', surname: 'Петров', patronymic: 'Иванович' } };
    response = { items: [{ ...DETAIL, owner }], meta: { nextToken: null } };
    const page = await service.getAll();
    expect(page.items[0].owner).toEqual(owner);

    response = { ...DETAIL, owner };
    const detail = await service.findByUuid(UUID);
    expect(detail.owner).toEqual(owner);
    expect(requests).toHaveLength(2);
  });

  it.each([
    undefined,
    null,
    { kind: 'unknown', user: null },
    { kind: 'user', user: { name: null, surname: null, patronymic: null } },
    { kind: 'user', user: { name: 'Иван', surname: null, patronymic: null } },
  ])('accepts an absent or incomplete customer profile: %j', async (owner) => {
    response = { items: [{ ...DETAIL, owner }], meta: { nextToken: null } };
    const page = await service.getAll();
    expect(page.items[0].owner).toEqual(owner);
  });

  it('validates the projected profile and discards unrelated identity fields', async () => {
    response = { ...DETAIL, owner: { kind: 'user', user: { name: 42, surname: null, patronymic: null } } };
    await expect(service.findByUuid(UUID)).rejects.toBeDefined();

    response = {
      ...DETAIL,
      owner: { kind: 'user', user: { name: 'Иван', surname: null, patronymic: null, login: 'private' } },
    };
    expect((await service.findByUuid(UUID)).owner?.user).not.toHaveProperty('login');
  });
  it('sends a validated correction; command ID and version survive transport unchanged', async () => {
    await service.manage(UUID, {
      kind: 'reduce',
      commandId: UUID,
      expectedVersion: DETAIL.version,
      reason: ' Просьба покупателя ',
      items: [{ recordUuid: UUID, quantity: 0 }],
    });
    expect(requests[0].url).toBe(`/api/admin/v1/orders/${UUID}/reduce`);
    expect(JSON.parse(requests[0].data)).toEqual({
      commandId: UUID,
      expectedVersion: DETAIL.version,
      reason: 'Просьба покупателя',
      items: [{ recordUuid: UUID, quantity: 0 }],
    });
  });
  it('sends the complete adjustment including excluded and increased lines without sending money', async () => {
    const otherRecordUuid = 'fe12f78a-ab0d-4bbe-bc6e-af67c15da75d';
    await service.manage(UUID, {
      kind: 'adjust',
      commandId: UUID,
      expectedVersion: DETAIL.version,
      reason: 'Согласовано',
      items: [
        { recordUuid: UUID, quantity: 0 },
        { recordUuid: otherRecordUuid, quantity: 2147483647 },
      ],
    });
    expect(requests[0].url).toBe(`/api/admin/v1/orders/${UUID}/adjust`);
    expect(JSON.parse(requests[0].data)).toEqual({
      commandId: UUID,
      expectedVersion: DETAIL.version,
      reason: 'Согласовано',
      items: [
        { recordUuid: UUID, quantity: 0 },
        { recordUuid: otherRecordUuid, quantity: 2147483647 },
      ],
    });
  });
  it('accepts adjustment history and keeps its server amount unchanged', async () => {
    response = {
      ...DETAIL,
      operations: [
        {
          uuid: UUID,
          kind: 'adjust',
          status: 'completed',
          actorUuid: UUID,
          actorType: 'staff',
          reason: 'Согласовано',
          amount: '0.00',
          items: [{ recordUuid: UUID, quantity: 3 }],
          createdAt: DETAIL.createdAt,
          updatedAt: DETAIL.updatedAt,
          failureCode: null,
        },
      ],
    };
    const detail = await service.findByUuid(UUID);
    expect(detail.operations[0].kind).toBe('adjust');
    expect(detail.operations[0].amount).toBe('0.00');
  });
  it('rejects negative quantities before transport', async () => {
    await expect(
      service.manage(UUID, {
        kind: 'return',
        commandId: UUID,
        expectedVersion: '1',
        reason: 'Возврат',
        items: [{ recordUuid: UUID, quantity: -1 }],
      }),
    ).rejects.toBeDefined();
    expect(requests).toHaveLength(0);
  });
  it('rejects malformed financial results instead of rendering guessed amounts', async () => {
    response = { ...DETAIL, management: { ...DETAIL.management, currentTotal: 15 } };
    await expect(service.findByUuid(UUID)).rejects.toBeDefined();
  });
});
