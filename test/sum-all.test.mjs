import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sumIterable } from '../sum.mjs';

test('sumIterable returns zero for an empty sequence', () => {
  assert.equal(sumIterable([]), 0);
});

test('sumIterable adds an array including negative numbers', () => {
  assert.equal(sumIterable([4, -9, 2]), -3);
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
