import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sumIterable, clamp } from '../sum.mjs';

test('sumIterable 对含负数的 Int32Array 求和', () => {
  assert.equal(sumIterable(new Int32Array([-5, 10, 15])), 20);
});

test('clamp 保持对称区间内的零值不变', () => {
  assert.equal(clamp(0, -10, 10), 0);
});
