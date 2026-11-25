import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sumIterable } from '../sum.mjs';

test('sumIterable keeps a small value cancelled by large opposite-signed values in a Float64Array', () => {
  assert.equal(sumIterable(new Float64Array([1e16, 1, -1e16])), 1);
  assert.equal(sumIterable(new Float64Array([1e16, 0.1, -1e16])), 0.1);
});

test('sumIterable adds a signed integer TypedArray including negative numbers', () => {
  assert.equal(sumIterable(new Int8Array([4, -9, 2])), -3);
  // 和以普通数字返回，不会被折回元素类型的位宽
  assert.equal(sumIterable(new Int32Array([2147483647, 2147483647, 2])), 4294967296);
});

test('sumIterable returns zero for an empty TypedArray', () => {
  assert.equal(sumIterable(new Float64Array(0)), 0);
});
