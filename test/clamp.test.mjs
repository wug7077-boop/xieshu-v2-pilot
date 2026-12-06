import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../sum.mjs';

test('keeps in-range values unchanged', () => assert.equal(clamp(5, 1, 10), 5));

test('clamps values below the minimum to it', () => assert.equal(clamp(-3, 1, 10), 1));

test('clamps values above the maximum to it', () => assert.equal(clamp(42, 1, 10), 10));

test('keeps values equal to the bounds', () => {
  assert.equal(clamp(1, 1, 10), 1);
  assert.equal(clamp(10, 1, 10), 10);
});

test('throws a RangeError when the bounds are reversed', () => {
  assert.throws(() => clamp(5, 10, 1), RangeError);
  assert.throws(() => clamp(0, 10, 1), RangeError);
  assert.throws(() => clamp(20, 10, 1), RangeError);
});

test('rejects non-number parameters with a TypeError', () => {
  assert.throws(() => clamp('5', 1, 10), TypeError);
  assert.throws(() => clamp(5, '1', 10), TypeError);
  assert.throws(() => clamp(5, 1, '10'), TypeError);
  assert.throws(() => clamp(null, 1, 10), TypeError);
  assert.throws(() => clamp(undefined, 1, 10), TypeError);
});

test('rejects NaN parameters with a TypeError', () => {
  assert.throws(() => clamp(NaN, 1, 10), TypeError);
  assert.throws(() => clamp(5, NaN, 10), TypeError);
  assert.throws(() => clamp(5, 1, NaN), TypeError);
});
