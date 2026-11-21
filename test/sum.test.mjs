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

test('sumPositive returns zero with no arguments', () => {
  assert.equal(sums.sumPositive(), 0);
});

test('sumPositive adds only the strictly positive arguments', () => {
  assert.equal(sums.sumPositive(-4, 0.5, 0, 2, -1, 3), 5.5);
});

test('sumPositive returns zero when all arguments are nonpositive', () => {
  assert.equal(sums.sumPositive(-3, 0, -1), 0);
});
