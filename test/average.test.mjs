import { test } from 'node:test';
import assert from 'node:assert/strict';
import { average } from '../sum.mjs';

test('averages a plain array', () => assert.equal(average([2, 4, 6]), 4));

test('averages a TypedArray', () => {
  assert.equal(average(new Float64Array([1, 2, 3, 4])), 2.5);
});

test('keeps small values in the mean after large-number cancellation', () => {
  // 朴素求和的中间值会舍入丢失，平均会错成 0；补偿求和保住中间的 1
  assert.equal(average([1e16, 1, -1e16]), 1 / 3);
});

test('returns the value itself for a single element', () => assert.equal(average([-7]), -7));

test('returns zero for an empty array', () => assert.equal(average([]), 0));

test('averages a one-shot iterable such as a generator', () => {
  function* numbers() {
    yield 1;
    yield 2;
  }
  assert.equal(average(numbers()), 1.5);
});

test('rejects non-iterable input with a TypeError', () => {
  assert.throws(() => average(42), TypeError);
  assert.throws(() => average(null), TypeError);
});

test('rejects non-number elements with a TypeError', () => {
  assert.throws(() => average([1, '2']), TypeError);
});

test('rejects BigInt TypedArray elements with a TypeError', () => {
  assert.throws(() => average(new BigInt64Array([1n, 2n])), TypeError);
});
