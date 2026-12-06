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
