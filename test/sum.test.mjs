import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as sums from '../sum.mjs';

test('sums two numbers', () => assert.equal(sums.sum(2, 3), 5));

test('sumAll returns zero with no arguments', () => {
  assert.equal(sums.sumAll(), 0);
});

test('sumAll adds all arguments including negative numbers', () => {
  assert.equal(sums.sumAll(4, -9, 2), -3);
});

test('product returns one with no arguments', () => {
  assert.equal(sums.product(), 1);
});

test('product multiplies all arguments including negative numbers', () => {
  assert.equal(sums.product(4, -3, 2), -24);
  assert.equal(sums.product(-4, -3, 2), 24);
});
