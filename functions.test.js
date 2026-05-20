import { modulus, power, sqrt } from './functions.js';

describe('modulus', () => {
  test('returns remainder of 10 divided by 3', () => {
    expect(modulus(10, 3)).toBe(1);
  });
  test('returns 0 when divides evenly', () => {
    expect(modulus(9, 3)).toBe(0);
  });
  test('handles negative numbers correctly', () => {
    expect(modulus(-10, 3)).toBe(-1);
  });
  test('returns the number itself if divisor is larger', () => {
    expect(modulus(3, 10)).toBe(3);
  });
  test('returns NaN when dividing by 0', () => {
    expect(modulus(5, 0)).toBeNaN();
  });
});

describe('power', () => {
  test('2 to the power of 3 equals 8', () => {
    expect(power(2, 3)).toBe(8);
  });
  test('any number to the power of 0 equals 1', () => {
    expect(power(5, 0)).toBe(1);
  });
  test('negative exponent returns a fraction', () => {
    expect(power(2, -1)).toBe(0.5);
  });
  test('0 to any power equals 0', () => {
    expect(power(0, 5)).toBe(0);
  });
  test('10 to the power of 2 equals 100', () => {
    expect(power(10, 2)).toBe(100);
  });
});

describe('sqrt', () => {
  test('square root of 9 equals 3', () => {
    expect(sqrt(9)).toBe(3);
  });
  test('square root of 0 equals 0', () => {
    expect(sqrt(0)).toBe(0);
  });
  test('square root of 2 approximately', () => {
    expect(sqrt(2)).toBeCloseTo(1.414, 3);
  });
  test('square root of 1 equals 1', () => {
    expect(sqrt(1)).toBe(1);
  });
  test('square root of a negative number equals NaN', () => {
    expect(sqrt(-1)).toBeNaN();
  });
});