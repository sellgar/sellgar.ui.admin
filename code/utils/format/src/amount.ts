interface INumberFormatOptions {
  hundredthsAfterDecimal?: boolean;
  locale?: string;
}

export const amountFormat = (amount: number | string, options?: INumberFormatOptions) => {
  const locale = options?.locale || 'ru-RU';
  const fraction = typeof amount === 'string' ? /^[+-]?\d+\.(\d+)$/.exec(amount.trim())?.[1] : undefined;
  const hasFraction = fraction === undefined ? Number(amount) % 1 !== 0 : /[1-9]/.test(fraction);

  // Intl принимает десятичную строку без потери точности; TypeScript требует StringNumericLiteral.
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: options?.hundredthsAfterDecimal || hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
    useGrouping: true,
  }).format(amount as number | Intl.StringNumericLiteral);
};
