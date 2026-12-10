import { test } from 'node:test';
import assert from 'node:assert/strict';
import { average, clamp, sumAll, sumIterable } from '../sum.mjs';

test('sumIterable returns zero for an empty sequence', () => {
  assert.equal(sumIterable([]), 0);
});

test('sumIterable adds an array including negative numbers', () => {
  assert.equal(sumIterable([4, -9, 2]), -3);
});

test('sumIterable adds the values of a Set', () => {
  assert.equal(sumIterable(new Set([-7, 0, 10])), 3);
});

test('sumIterable adds the values of a Map', () => {
  assert.equal(sumIterable(new Map([['a', -4], ['b', 9]]).values()), 5);
});

test('sumIterable consumes a one-shot generator in a single pass', () => {
  function* numbers() {
    yield 1;
    yield 2;
    yield 3;
  }

  const generator = numbers();
  assert.equal(sumIterable(generator), 6);
  assert.equal(generator.next().done, true);
});

test('sumIterable throws TypeError when an element is not a number', () => {
  assert.throws(() => sumIterable([1, '2']), TypeError);
});

test('sumIterable throws TypeError on a sparse array hole between numbers', () => {
  const sparse = [1, , 3];
  assert.equal(1 in sparse, false, '索引 1 应为真实空槽，而非显式 undefined');
  assert.throws(() => sumIterable(sparse), TypeError);
});

test('sumIterable closes a one-shot generator when throwing on a non-number', () => {
  const produced = [];
  let finallyRan = false;

  function* oneShot() {
    try {
      produced.push(1);
      yield 1;
      produced.push('2');
      yield '2';
      produced.push(3);
      yield 3;
    } finally {
      finallyRan = true;
    }
  }

  const generator = oneShot();
  assert.throws(() => sumIterable(generator), TypeError);
  assert.ok(finallyRan, 'the generator finally block should have run');
  assert.deepEqual(produced, [1, '2'], 'values after the non-number should not be read');
  assert.equal(generator.next().done, true);
});

test('sumIterable keeps a small value cancelled by large opposite-signed values in an array', () => {
  assert.equal(sumIterable([1e16, 1, -1e16]), 1);
});

test('sumIterable keeps a small value cancelled by large opposite-signed values from a one-shot generator', () => {
  function* numbers() {
    yield 1e16;
    yield 1;
    yield -1e16;
  }

  assert.equal(sumIterable(numbers()), 1);
});

test('sumIterable rethrows the exact error object a generator throws after a number', () => {
  const boom = new Error('generator failed after the first yield');

  function* throwing() {
    yield 1;
    throw boom;
  }

  let thrown = null;
  try {
    sumIterable(throwing());
  } catch (error) {
    thrown = error;
  }

  assert.strictEqual(thrown, boom, 'sumIterable 必须把生成器抛出的同一个错误对象原样抛给调用者');
});

test('sumIterable returns Infinity once a finite prefix is followed by Infinity', () => {
  assert.equal(sumIterable([1, 2, Infinity]), Infinity);
  assert.equal(sumIterable([-1, -2, -Infinity]), -Infinity);
});

test('sumIterable returns NaN when positive and negative Infinity meet', () => {
  assert.equal(sumIterable([Infinity, -Infinity]), NaN);
  assert.equal(sumIterable([-Infinity, Infinity]), NaN);
});

test('sumIterable propagates NaN from the input', () => {
  assert.equal(sumIterable([NaN]), NaN);
  assert.equal(sumIterable([1, NaN, 2]), NaN);
});

test('sumIterable returns Infinity when two finite values overflow positively', () => {
  assert.equal(sumIterable([Number.MAX_VALUE, Number.MAX_VALUE]), Infinity);
});

test('sumIterable returns -Infinity when two finite values overflow negatively', () => {
  assert.equal(sumIterable([-Number.MAX_VALUE, -Number.MAX_VALUE]), -Infinity);
});

test('sumAll keeps a small value cancelled by large opposite-signed values', () => {
  assert.equal(sumAll(1e16, 1, -1e16), 1);
});

test('sumIterable and sumAll keep 1 after cancellation at two magnitudes', () => {
  const values = [2 ** 110, 2 ** 55, 1, -(2 ** 55), -(2 ** 110)];
  assert.equal(sumIterable(new Float64Array(values)), 1);
  assert.equal(sumAll(...values), 1);
});

test('sumIterable and sumAll keep -1 after cancellation at two magnitudes', () => {
  const values = [-(2 ** 110), -(2 ** 55), -1, 2 ** 55, 2 ** 110];
  assert.equal(sumIterable(new Float64Array(values)), -1);
  assert.equal(sumAll(...values), -1);
});

test('sumAll keeps JavaScript addition for non-number arguments', () => {
  assert.equal(sumAll(1, '2'), '12');
});

test('sumAll returns Infinity once a finite prefix is followed by Infinity', () => {
  assert.equal(sumAll(1, 2, Infinity), Infinity);
  assert.equal(sumAll(-1, -2, -Infinity), -Infinity);
});

test('sumAll returns NaN when positive and negative Infinity meet', () => {
  assert.ok(Number.isNaN(sumAll(Infinity, -Infinity)), '正负无穷大相加应为 NaN');
  assert.ok(Number.isNaN(sumAll(-Infinity, Infinity)), '负正无穷大相加应为 NaN');
});

test('sumAll propagates NaN from the input', () => {
  assert.ok(Number.isNaN(sumAll(NaN)), '单个 NaN 输入应返回 NaN');
  assert.ok(Number.isNaN(sumAll(1, NaN, 2)), '有限数与 NaN 混合应返回 NaN');
});

test('sumAll returns Infinity when two finite values overflow positively', () => {
  assert.equal(sumAll(Number.MAX_VALUE, Number.MAX_VALUE), Infinity);
});

test('sumAll returns -Infinity when two finite values overflow negatively', () => {
  assert.equal(sumAll(-Number.MAX_VALUE, -Number.MAX_VALUE), -Infinity);
});

test('sumIterable adds the values of an Int32Array', () => {
  assert.equal(sumIterable(new Int32Array([12, -5, 8])), 15);
});

test('sumIterable adds the values of an Int16Array', () => {
  assert.equal(sumIterable(new Int16Array([20, -7, 4])), 17);
});

test('sumIterable adds the values of an Int8Array', () => {
  assert.equal(sumIterable(new Int8Array([10, -3, 5])), 12);
});

test('sumIterable adds the values of a Uint8ClampedArray', () => {
  assert.equal(sumIterable(new Uint8ClampedArray([5, 10, 20])), 35);
});

test('sumIterable adds the values of a Uint16Array', () => {
  assert.equal(sumIterable(new Uint16Array([3, 7, 15])), 25);
});

test('average averages an Int16Array including positive and negative numbers and returns zero for an empty Float64Array', () => {
  // 平均值复用补偿求和，结果以普通数字返回，不会被折回元素类型的位宽
  assert.equal(average(new Int16Array([12, -5, 8])), 5);
  // 空序列没有平均值，按契约返回 0
  assert.equal(average(new Float64Array(0)), 0);
});

test('clamp keeps values when the bounds are equal and when a value equals a bound', () => {
  // 上下界相等时闭区间只剩一个点，区间内外都截断到该点
  assert.equal(clamp(5, 5, 5), 5);
  assert.equal(clamp(3, 5, 5), 5);
  assert.equal(clamp(7, 5, 5), 5);
  // 边界值恰好等于 min / max 时原样返回
  assert.equal(clamp(1, 1, 10), 1);
  assert.equal(clamp(10, 1, 10), 10);
});
