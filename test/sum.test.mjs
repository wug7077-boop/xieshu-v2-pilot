import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as sums from '../sum.mjs';

test('sums two numbers', () => assert.equal(sums.sum(2, 3), 5));

test('sums exact binary fractions', () => {
  assert.equal(sums.sum(1.25, -0.5), 0.75);
});

test('sumAll returns zero with no arguments', () => {
  assert.equal(sums.sumAll(), 0);
});

test('sumAll adds all arguments including negative numbers', () => {
  assert.equal(sums.sumAll(4, -9, 2), -3);
});

test('sumAll returns the value when given a single negative number', () => {
  assert.equal(sums.sumAll(-7), -7);
});
