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
