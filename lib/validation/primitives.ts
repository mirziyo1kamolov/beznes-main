import Decimal from 'decimal.js';
import { z } from 'zod';

const DECIMAL_PATTERN = /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/;
const NON_NEGATIVE_DECIMAL_PATTERN = /^(?:0|[1-9]\d*)(?:\.\d+)?$/;

export const decimalString = z.string().regex(DECIMAL_PATTERN, 'Enter a finite decimal value');
export const nonNegativeDecimalString = z.string().regex(
  NON_NEGATIVE_DECIMAL_PATTERN,
  'Enter a non-negative decimal value',
);
export const positiveInt = z.number().int().positive();
export const nonNegativeInt = z.number().int().nonnegative();
export const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Enter a valid year and month');

export const percentString = z.string().refine((value) => {
  if (!NON_NEGATIVE_DECIMAL_PATTERN.test(value)) return false;
  const percent = new Decimal(value);
  return percent.lte(100);
}, 'Enter a percentage from 0 to 100');

export const isoDate = z.string().refine((value) => {
  if (!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)) {
    return false;
  }
  return !Number.isNaN(Date.parse(value));
}, 'Enter a valid ISO date');

export const currencyCode = z.enum(['UZS', 'USD', 'EUR', 'RUB', 'KZT']);
export const localeCode = z.enum(['uz', 'ru', 'en']);
export const safeUrl = z.string().refine((value) => {
  if (value === '') return true;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}, 'Enter an HTTP or HTTPS URL');
export const idString = z.string().uuid();
