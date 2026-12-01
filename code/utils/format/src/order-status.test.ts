import { describe, expect, it } from 'vitest';

import { orderStatusFormat } from './order-status.ts';
import { statusColorFormat } from './status-color.ts';

describe('Order return status formatting', () => {
  it.each([
    ['completed', 'Исполнен', 'green'],
    ['partially_returned', 'Частично возвращён', 'orange'],
    ['returned', 'Возвращён', 'orange'],
  ])('displays the server status %s without inspecting amounts', (status, label, color) => {
    expect(orderStatusFormat(status)).toBe(label);
    expect(statusColorFormat(status)).toBe(color);
  });
});
