import { describe, expect, it } from 'vitest';

import { amountFormat } from './amount.ts';

describe('amountFormat', () => {
  it('сохраняет точность денежных строк за пределами Number', () => {
    expect(amountFormat('123456789012345678.99', { hundredthsAfterDecimal: true })).toBe(
      '123\u00a0456\u00a0789\u00a0012\u00a0345\u00a0678,99',
    );
    expect(amountFormat('123456789012345678.10')).toBe('123\u00a0456\u00a0789\u00a0012\u00a0345\u00a0678,10');
    expect(amountFormat('123456789012345678.00')).toBe('123\u00a0456\u00a0789\u00a0012\u00a0345\u00a0678');
  });

  it('показывает копейки при явном запросе, включая нулевую сумму', () => {
    expect(amountFormat('0.00', { hundredthsAfterDecimal: true })).toBe('0,00');
    expect(amountFormat('1500.50', { hundredthsAfterDecimal: true })).toBe('1\u00a0500,50');
    expect(amountFormat('1500', { hundredthsAfterDecimal: true })).toBe('1\u00a0500,00');
  });

  it('сохраняет поведение целых и дробных сумм без опций', () => {
    expect(amountFormat('0.00')).toBe('0');
    expect(amountFormat(1500)).toBe('1\u00a0500');
    expect(amountFormat(1500.5)).toBe('1\u00a0500,50');
    expect(amountFormat('1500.50')).toBe('1\u00a0500,50');
    expect(amountFormat('-1500.50')).toBe('-1\u00a0500,50');
  });

  it('сохраняет округление, научную запись и выбор локали', () => {
    expect(amountFormat('1.235')).toBe('1,24');
    expect(amountFormat('1e-1')).toBe('0,10');
    expect(amountFormat('1e3')).toBe('1\u00a0000');
    expect(amountFormat('1500.50', { locale: 'en-US', hundredthsAfterDecimal: true })).toBe('1,500.50');
  });
});
