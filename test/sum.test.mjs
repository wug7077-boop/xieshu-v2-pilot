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

test('average keeps a small value cancelled by large values in a Float64Array subarray view', () => {
  // 首尾哨兵 99 与 77 留在子视图之外：朴素求和把 1e16 + 1 - 1e16 舍入成 0，平均会错成 0。
  assert.equal(
    sums.average(new Float64Array([99, 1e16, 1, -1e16, 77]).subarray(1, 4)),
    1 / 3,
    'average must keep the small value cancelled by large values visible through the view',
  );
});

test('average averages Uint32Array elements without wrapping the sum', () => {
  // 4294967295 + 1 超出 32 位无符号范围：和不能回绕成 0，平均值取 2^31。
  assert.equal(
    sums.average(new Uint32Array([4294967295, 1])),
    2147483648,
    'average must divide the sum retained beyond 32 bits by the element count',
  );
});

test('clamp truncates infinite values into the bounded range', () => {
  // ±Infinity 是合法 number，闭区间截断把它拉回上下界，而不是抛错或原样放行。
  assert.equal(sums.clamp(-Infinity, -10, 10), -10);
  assert.equal(sums.clamp(Infinity, -10, 10), 10);
});

test('average averages Int32Array negative-minimum elements without wrapping the sum', () => {
  // 首尾哨兵 100 与 200 留在子视图之外：两个 -2147483648 累加到 -2^32，已越过有符号 32 位下限，
  // 和不能回绕成 0，平均值仍取 -2147483648。
  assert.equal(
    sums.average(new Int32Array([100, -2147483648, -2147483648, 200]).subarray(1, 3)),
    -2147483648,
    'average must keep the Int32Array sum beyond the signed 32-bit lower bound unwrapped',
  );
});

test('average closes a one-shot generator when throwing on a non-number', () => {
  const produced = [];
  let finallyRuns = 0;

  function* oneShot() {
    try {
      for (const value of [1, '2', 3]) {
        produced.push(value);
        yield value;
      }
    } finally {
      finallyRuns += 1;
    }
  }

  const generator = oneShot();
  assert.throws(() => sums.average(generator), TypeError);
  assert.deepEqual(produced, [1, '2'], 'average should stop at the non-number');
  assert.equal(finallyRuns, 1, 'the generator finally block should run exactly once');
  assert.equal(generator.next().done, true);
});

test('average preserves the fractional mean of a Uint8ClampedArray subarray view', () => {
  assert.equal(
    sums.average(new Uint8ClampedArray([99, 1, 2, 77]).subarray(1, 3)),
    1.5,
    'average must use only the visible elements and preserve the fractional result',
  );
});
