import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../sum.mjs';

test('sums two numbers', () => assert.equal(sum(2, 3), 5));
