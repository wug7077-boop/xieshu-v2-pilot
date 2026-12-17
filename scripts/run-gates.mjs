import { run } from 'node:test';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const checks = {
  architecture: '依赖边界：算术核心保持独立，不引入外部模块或反向引用测试',
  hygiene: '测试卫生：禁止独占测试或套件',
  typecheck: '接口契约：公开算术函数保持可调用，返回数值',
};

// 三项治理断言是同一轮全量单测的子集。缺失、重复或跳过均不能推断为通过。
export function collectChecks(events, success, elapsed, scopes) {
  const result = (id, ok, durationMs) => ({
    id, scope: scopes[id], status: ok ? 'pass' : 'fail', skipped: false,
    durationMs: Math.round(durationMs), violations: ok ? [] : [{code: 'test-failed', message: scopes[id] + ' 未通过或缺少唯一实测结果'}],
  });
  return [...Object.entries(checks).map(([id, name]) => {
    const hits = events.filter(e => e.data.name === name && resolve(e.data.file ?? '') === resolve('test/governance.test.mjs'));
    const [hit] = hits;
    return result(id, hits.length === 1 && hit.type === 'test:pass' && !hit.data.skip && !hit.data.todo,
      hit?.data.details?.duration_ms ?? 0);
  }), result('test', success && events.length > 0, elapsed)];
}

async function main(env) {
  const ci = process.argv.includes('--ci');
  const head = execFileSync('git', ['rev-parse', 'HEAD'], {encoding:'utf8'}).trim();
  const raw = readFileSync('docs/gate-plan.json');
  const plan = JSON.parse(raw);
  const planDigest = createHash('sha256').update(readFileSync('docs/code-governance.json')).update('\0').update(raw).digest('hex');
  const start = performance.now();
  const events = [];
  let success = false;
  for await (const event of run()) {
    const {type, data} = event;
    if (type === 'test:summary' && !data.file) success = data.success;
    if (type === 'test:pass' || type === 'test:fail') {
      events.push(event);
      if (type === 'test:fail') console.error(data.name, data.details.error);
    }
  }
  const gates = collectChecks(events, success, performance.now() - start, plan.scopes);
  const execution = {version: 1, testedSha: head, planDigest, ...(ci ? {
    timing: env.GITHUB_EVENT_NAME === 'merge_group' ? 'merge-queue' : 'pr-ci',
    baseSha: env.BASE_SHA, runId: env.GITHUB_RUN_ID, attempt: Number(env.GITHUB_RUN_ATTEMPT),
  } : {timing: 'local-ci', worktreeDigest: env.XIESHU_WORKTREE_DIGEST, runId: env.XIESHU_GATE_RUN_ID, attempt: 1})};
  const report = {schemaVersion: 1, mode: ci ? 'ci' : 'local', execution, gates,
    generatedAt: new Date().toISOString(), repository: ci ? env.GITHUB_REPOSITORY : env.XIESHU_REPOSITORY,
    commitSha: ci ? env.HEAD_SHA : head};
  if (!env.XIESHU_GATE_REPORT || !report.repository || !execution.runId || !report.commitSha ||
      !(ci ? execution.baseSha : execution.worktreeDigest)) throw new Error('请使用协枢门禁入口');
  writeFileSync(env.XIESHU_GATE_REPORT, JSON.stringify(report));
  for (const gate of gates) console.log(gate.id, gate.status);
  if (gates.some(g => g.status !== 'pass')) process.exitCode = 1;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.env);
