import { test } from 'node:test';
import assert from 'node:assert/strict';
import { collectChecks } from '../scripts/run-gates.mjs';

test('治理子项必须有唯一、同文件且未跳过的通过记录', () => {
  const hit = {type: 'test:pass', data: {file: 'test/governance.test.mjs', name: '测试卫生：禁止独占测试或套件'}};
  const status = events => collectChecks(events, true, 1, {}).find(g => g.id === 'hygiene').status;
  assert.equal(status([hit]), 'pass');
  for (const events of [[], [hit,hit], [{...hit,type:'test:fail'}],
    ...[{skip:true},{todo:true},{file:'test/other.test.mjs'}].map(change => [{...hit,data:{...hit.data,...change}}])]) {
    assert.equal(status(events), 'fail');
  }
  assert.equal(collectChecks([hit], false, 1, {}).at(-1).status, 'fail');
});
