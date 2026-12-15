import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as sums from '../sum.mjs';

test('sums two numbers', () => assert.equal(sums.sum(2, 3), 5));

test('sums exact binary fractions', () => {
  assert.equal(sums.sum(1.25, -0.5), 0.75);
});

test('sums two negative numbers', () => assert.equal(sums.sum(-2, -3), -5));

test('sums two zeros', () => assert.equal(sums.sum(0, 0), 0));

test('sums two decimal fractions', () => assert.equal(sums.sum(0.1, 0.2), 0.30000000000000004));

test('sumAll returns zero with no arguments', () => {
  assert.equal(sums.sumAll(), 0);
});

test('sumAll adds all arguments including negative numbers', () => {
  assert.equal(sums.sumAll(4, -9, 2), -3);
});

test('sumAll returns the value when given a single negative number', () => {
  assert.equal(sums.sumAll(-7), -7);
});

test('sumIterable adds Uint32Array elements without wrapping', () => {
  assert.equal(
    sums.sumIterable(new Uint32Array([4294967295, 2])),
    4294967297,
    'Uint32Array sum must retain the carry beyond 32 bits',
  );
});

test('sumIterable rejects BigInt64Array elements with a TypeError', () => {
  assert.throws(() => sums.sumIterable(new BigInt64Array([1n, 2n])), TypeError);
});

test('sumIterable rejects non-empty BigUint64Array elements with a TypeError', () => {
  assert.throws(() => sums.sumIterable(new BigUint64Array([1n])), TypeError);
});

test('sumIterable adds exactly representable positive and negative Float32Array values', () => {
  assert.equal(sums.sumIterable(new Float32Array([1.25, -0.5])), 0.75);
});

test('sumIterable adds only the elements within a TypedArray subarray view', () => {
  // 首尾哨兵 1000 与 2000 留在子视图之外：子视图从非零起点开始，且不含末项。
  assert.equal(sums.sumIterable(new Int16Array([1000, 7, -2, 2000]).subarray(1, 3)), 5);
});

test('average averages only the elements within a Float64Array subarray view', () => {
  // 首尾哨兵 100 与 200 留在子视图之外：非空视图的分母取视图内的实际元素数 2。
  assert.equal(
    sums.average(new Float64Array([100, 1.5, -0.5, 200]).subarray(1, 3)),
    0.5,
    'average must divide by the number of elements visible through the view',
  );
});

test('average returns zero for an empty Float64Array subarray view', () => {
  // 首尾哨兵 100 与 200 留在子视图之外：subarray(1, 1) 是空视图，按契约返回 0。
  assert.equal(
    sums.average(new Float64Array([100, 200]).subarray(1, 1)),
    0,
    'average must return 0 for an empty view',
  );
});
