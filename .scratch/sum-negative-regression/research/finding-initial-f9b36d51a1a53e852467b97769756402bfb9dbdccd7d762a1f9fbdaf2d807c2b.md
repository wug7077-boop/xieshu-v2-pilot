# 调查事实记录：initial

## 稳定引用与适用基准

- 原决定：sum-negative-regression-v2
- Run / 任务 / 派工：run_4273325deaff / task_6d0a0eba6617 / ctx_073bb8e420af
- 仓库 / 主题："wug7077-boop/xieshu-v2-pilot" / "sum-negative-regression"
- 固定草稿：dd704213b2cc377fc66c321332a830dd1dbd7ca0:.scratch/sum-negative-regression/spec.md（blob d367c62ceea88b3b90a98cb57dc03cd7cfe8279a）
- 冻结代码基准："e3b4948ff66ac058d020b084c114cfa24e89fd57"
- 回报基准："e3b4948ff66ac058d020b084c114cfa24e89fd57"
- 边界影响：same-scope

## 结论

test/sum.test.mjs 在基准 e3b4948ff66ac058d020b084c114cfa24e89fd57 上没有「加零」用例（共 5 条用例，sum() 仅第 5 行、第 7-9 行两条，没有 sum 调用带 0 操作数）。「小数相加」存在口径分叉：第 7-9 行 sums exact binary fractions 相加两个小数 1.25 与 -0.5，但断言的是精确二进制结果 0.75，不涉及 IEEE 舍入。用户确认：小数那条指的是 sum(0.1, 0.2) 返回 0.30000000000000004 这种 IEEE 舍入的结果，现有的 sums exact binary fractions 不算同类；加零也确实没有。按草稿结果分叉走「两类都没有 → 两条都照加」，D1 保持 3 条断言，调查没有改变范围，工单 #30 不变。

## 受影响条目

- {
  "id": "D3",
  "reason": "由调查事实和用户确认走「两类都没有 → 两条都照加」分叉；D1 保持 3 条断言"
}

## 原始证据

来源："test/sum.test.mjs:5、7-9、11-13、15-17、19-21"

```text
核对方式：调查者（task_6d0a0eba6617 / ctx_073bb8e420af）在独立基准 e3b4948ff66ac058d020b084c114cfa24e89fd57 上只读 test/sum.test.mjs 与 sum.mjs 两个文件，未运行测试、未写入。主 Agent 在同一基准上逐项复核：核对两个文件的 blob、列出全部 sum( 调用、核对调查目标树干净且 HEAD 未变，并核对了草稿冻结提交的 blob。

test/sum.test.mjs 现有用例（逐条，共 5 条）：
- 第 5 行 sums two numbers：sums.sum(2, 3) 等于 5（两个正整数）
- 第 7-9 行 sums exact binary fractions：sums.sum(1.25, -0.5) 等于 0.75（两个精确二进制小数，混合符号，结果精确）
- 第 11-13 行 sumAll returns zero with no arguments：sums.sumAll() 等于 0（属 sumAll，不是 sum 的加零）
- 第 15-17 行 sumAll adds all arguments including negative numbers：sums.sumAll(4, -9, 2) 等于 -3
- 第 19-21 行 sumAll returns the value when given a single negative number：sums.sumAll(-7) 等于 -7

核对到的事实：
1. 「加零」没有现成用例：全文只有第 5 行、第 8 行两处 sum( 调用，操作数分别是 (2, 3) 和 (1.25, -0.5)，没有 0 操作数。
2. 「小数相加」存在口径分叉：第 7-9 行确实相加两个小数（1.25 与 -0.5），但测试名与断言（0.75）强调的是精确二进制分数，不涉及 IEEE 双精度舍入；草稿例子是 sum(0.1, 0.2) 返回 0.30000000000000004。D2 认定「没有负数相加用例」时，也没有把这条含负数操作数的用例算作覆盖，口径一致。
3. 基准上的 blob：test/sum.test.mjs 为 2b43a48ddcb5b7b0236477e29d1b64bd3a7928a8，sum.mjs 为 d545788ddacc416a8b715e9675aca155ba7722bf；草稿冻结提交 dd704213b2cc377fc66c321332a830dd1dbd7ca0:.scratch/sum-negative-regression/spec.md 的 blob 为 d367c62ceea88b3b90a98cb57dc03cd7cfe8279a。

用户确认（2026-11-29，任务主会话收到用户指示）：小数那条指的是 sum(0.1, 0.2) 返回 0.30000000000000004 这种 IEEE 舍入的结果，现有的 sums exact binary fractions 不算同类；加零也确实没有。按「两类都没有 → D1 保持 3 条断言」记录，工单 #30 不变。

调查者原回报（worker_done，task_6d0a0eba6617 / ctx_073bb8e420af，原样）：
只读核对：git rev-parse 'dd704213b2cc377fc66c321332a830dd1dbd7ca0:.scratch/sum-negative-regression/spec.md' 输出 d367c62ceea88b3b90a98cb57dc03cd7cfe8279a，与任务给定 blob 一致，草稿 commit dd704213（路径 .scratch/sum-negative-regression/spec.md）全文已阅；按代码基准 e3b4948ff66ac058d020b084c114cfa24e89fd57（当前工作树 HEAD 与之相同）只读 test/sum.test.mjs（blob 2b43a48ddcb5b7b0236477e29d1b64bd3a7928a8）与 sum.mjs（blob d545788ddacc416a8b715e9675aca155ba7722bf），未运行测试、未写入。证据与输出：test/sum.test.mjs 共 5 条用例，其中 sum 只有第 5 行 'sums two numbers'（sum(2,3)=5）和第 7-9 行 'sums exact binary fractions'（sum(1.25,-0.5)=0.75）两条，全文没有任何 sum 调用带 0 操作数（第 11-13 行 sumAll() 空参数返回 0 属 sumAll，且草稿明确不动 sumAll/sumIterable 测试），故『加零』确定没有现成用例，『小数相加』则存在口径分叉——第 7-9 行虽相加两个小数 1.25 与 -0.5，但测试名与断言（0.75）强调的是精确二进制分数，并未覆盖草稿例子 sum(0.1,0.2)=0.30000000000000004 的 IEEE 双精度舍入，且 D2 已确认『无负数相加』时也未把含负数操作数的该用例算作覆盖，口径上一致。受影响条目：D3 落在「两类都没有→两条都照加（D1 保持 3 条）」或「只有小数相加已有→小数那条不重复加（D1 变 2 条）」两个分叉之间，『加零』在任何分叉下都应新增，最终由用户确认 D3 及 D1 里这两条断言是否新增；本次只读无写入，未办理定稿/开工/合并，等主 Agent 记录主题资料并带回用户决定。
```
