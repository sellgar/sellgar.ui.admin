import { afterEach, describe, expect, it, vi } from 'vitest';

import type { OrderServiceInterface } from '@library/domain';
import type { NavigateServiceInterface, RevalidateServiceInterface } from '@sellgar/app';

import { OrderReviewController } from '../order-review.controller.ts';

const args = { params: { uuid: 'order' } } as Parameters<OrderReviewController['loader']>[0];

describe('Order management progress refresh', () => {
  afterEach(() => vi.useRealTimers());
  it('refreshes processing operations and disposes the timer when the route closes', async () => {
    vi.useFakeTimers();
    const findByUuid = vi.fn().mockResolvedValue({ management: { inProcess: true }, status: 'paid' });
    const revalidate = vi.fn().mockResolvedValue(undefined);
    const controller = new OrderReviewController(
      { findByUuid } as unknown as OrderServiceInterface,
      {} as NavigateServiceInterface,
      { revalidate } as unknown as RevalidateServiceInterface,
    );
    await controller.loader(args);
    await vi.advanceTimersByTimeAsync(2000);
    expect(revalidate).toHaveBeenCalledOnce();
    await controller.loader(args);
    controller.dispose();
    await vi.advanceTimersByTimeAsync(4000);
    expect(revalidate).toHaveBeenCalledOnce();
  });
  it('does not poll a terminal order without active operations', async () => {
    vi.useFakeTimers();
    const revalidate = vi.fn();
    const controller = new OrderReviewController(
      {
        findByUuid: vi.fn().mockResolvedValue({ management: { inProcess: false }, status: 'completed' }),
      } as unknown as OrderServiceInterface,
      {} as NavigateServiceInterface,
      { revalidate } as unknown as RevalidateServiceInterface,
    );
    await controller.loader(args);
    await vi.advanceTimersByTimeAsync(10000);
    expect(revalidate).not.toHaveBeenCalled();
    controller.dispose();
  });
});
