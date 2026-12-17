import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import * as arithmetic from '../sum.mjs';

test('接口契约：公开算术函数保持可调用，返回数值', () => {
  const examples = [
    ['sum', [2, 3], 5],
    ['sumAll', [2, 3, 4], 9],
    ['sumIterable', [[2, 3]], 5],
    ['average', [[2, 4]], 3],
    ['clamp', [5, 0, 2], 2],
  ];
  for (const [name, args, expected] of examples) {
    assert.equal(typeof arithmetic[name], 'function', name);
    assert.equal(arithmetic[name](...args), expected, name);
  }
});

test('依赖边界：算术核心保持独立，不引入外部模块或反向引用测试', () => {
  const source = readFileSync(new URL('../sum.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(source, /^\s*(?:import\b|export\b.*\bfrom\s*['"])|\b(?:import|require)\s*\(/m);
});

test('测试卫生：禁止独占测试或套件', () => {
  const root = new URL('./', import.meta.url);
  const exclusive = /\b(?:it|test|describe|suite)\s*\.\s*only\s*\(|\bonly\s*:\s*true\b/;
  for (const file of readdirSync(root).filter(name => name.endsWith('.test.mjs'))) {
    assert.doesNotMatch(readFileSync(new URL(file, root), 'utf8'), exclusive, file);
  }
});
